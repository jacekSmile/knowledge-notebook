param(
  [string]$VaultRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")),
  [string]$Version = "3.0.1",
  [string]$OutputPath = ""
)

$ErrorActionPreference = "Stop"
$resolvedVault = (Resolve-Path -LiteralPath $VaultRoot).Path
$cleanVersion = $Version.Trim().TrimStart("v")
if ($cleanVersion -notmatch "^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$") { throw "Invalid release version: $Version" }
if (-not $OutputPath) { $OutputPath = Join-Path (Split-Path -Parent $resolvedVault) "knowledge-notebook-base-v$cleanVersion.zip" }
$tempParent = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$taskRoot = Join-Path $tempParent ("knowledge-notebook-package-" + [guid]::NewGuid().ToString("N"))
$baseName = "knowledge-notebook-base-v$cleanVersion"
$stagingRoot = Join-Path $taskRoot $baseName
$restoreRoot = Join-Path $taskRoot "restore-check"
$temporaryZip = Join-Path $taskRoot "$baseName.zip"

function Assert-TaskPath([string]$Path) {
  $resolved = [IO.Path]::GetFullPath($Path)
  if (-not $resolved.StartsWith($taskRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase) -and $resolved -ne $taskRoot) {
    throw "Refusing to modify a path outside the package workspace: $resolved"
  }
}

try {
  New-Item -ItemType Directory -Path $stagingRoot -Force | Out-Null
  foreach ($name in @(
    ".obsidian", ".obsidian-mobile",
    "00 Inbox", "01 Programming", "02 Research", "03 English", "04 Projects", "05 Reference",
    "06 Templates", "07 Attachments", "08 Journal", "09 Review", "11 Blog", "99 Archive",
    ".gitattributes", ".gitignore", "Home.md"
  )) {
    $source = Join-Path $resolvedVault $name
    if (-not (Test-Path -LiteralPath $source)) { throw "Required Base item is missing: $name" }
    Copy-Item -LiteralPath $source -Destination $stagingRoot -Recurse -Force
  }

  $pluginLicenses = @{
    "dataview" = "dataview-MIT.txt"
    "obsidian-spaced-repetition" = "spaced-repetition-MIT.txt"
    "quickadd" = "quickadd-MIT.txt"
    "read-only-view" = "read-only-view-0BSD.txt"
    "table-editor-obsidian" = "advanced-tables-GPL-3.0.txt"
    "templater-obsidian" = "templater-AGPL-3.0.txt"
    "various-complements" = "various-complements-MIT.txt"
    "cmdr" = "commander-MIT.txt"
    "knowledge-notebook-tools" = $null
    "knowledge-sync" = $null
  }
  foreach ($configDir in @(".obsidian", ".obsidian-mobile")) {
    foreach ($pluginId in $pluginLicenses.Keys) {
      $pluginDir = Join-Path $stagingRoot "$configDir\plugins\$pluginId"
      if (-not (Test-Path -LiteralPath $pluginDir)) { continue }
      $licenseName = $pluginLicenses[$pluginId]
      $licenseSource = if ($licenseName) { Join-Path $resolvedVault "LICENSES\$licenseName" } else { Join-Path $resolvedVault "LICENSE" }
      if (-not (Test-Path -LiteralPath $licenseSource)) { throw "Plugin license is missing: $pluginId" }
      Copy-Item -LiteralPath $licenseSource -Destination (Join-Path $pluginDir "LICENSE") -Force
    }
  }

  foreach ($relative in @(
    ".obsidian\workspace.json", ".obsidian\workspace-mobile.json",
    ".obsidian-mobile\workspace.json", ".obsidian-mobile\workspace-mobile.json",
    ".obsidian\plugins\knowledge-notebook-tools\device-cache",
    ".obsidian\plugins\knowledge-notebook-tools\recovery",
    ".obsidian-mobile\plugins\knowledge-notebook-tools\device-cache",
    ".obsidian-mobile\plugins\knowledge-notebook-tools\recovery",
    ".obsidian\plugins\knowledge-sync\data.json",
    ".obsidian-mobile\plugins\knowledge-sync\data.json"
  )) {
    $target = Join-Path $stagingRoot $relative
    Assert-TaskPath $target
    if (Test-Path -LiteralPath $target) { Remove-Item -LiteralPath $target -Recurse -Force }
  }

  $forbidden = Get-ChildItem -LiteralPath $stagingRoot -Recurse -Force | Where-Object {
    $_.Name -in @(".git", ".knowledge-notebook-src", ".trash", "README.md", "knowledgenotebook完整手册.html", "data.json") -and
      ($_.Name -ne "data.json" -or $_.FullName -like "*plugins\knowledge-sync\data.json") -or
    $_.Extension -match "^\.(?:pem|key|mp3)$"
  }
  if ($forbidden) { throw "Forbidden Base artifact: $($forbidden[0].FullName)" }

  $env:KNOWLEDGE_NOTEBOOK_VAULT_ROOT = $stagingRoot
  & node (Join-Path $resolvedVault ".knowledge-notebook-src\scripts\verify-vault.mjs")
  if ($LASTEXITCODE -ne 0) { throw "Staged Base verification failed" }

  Compress-Archive -LiteralPath $stagingRoot -DestinationPath $temporaryZip -CompressionLevel Optimal
  $resolvedOutput = [IO.Path]::GetFullPath($OutputPath)
  $outputParent = Split-Path -Parent $resolvedOutput
  if (-not (Test-Path -LiteralPath $outputParent)) { New-Item -ItemType Directory -Path $outputParent -Force | Out-Null }
  Move-Item -LiteralPath $temporaryZip -Destination $resolvedOutput -Force

  New-Item -ItemType Directory -Path $restoreRoot -Force | Out-Null
  Expand-Archive -LiteralPath $resolvedOutput -DestinationPath $restoreRoot
  $restoredVault = Join-Path $restoreRoot $baseName
  $env:KNOWLEDGE_NOTEBOOK_VAULT_ROOT = $restoredVault
  & node (Join-Path $resolvedVault ".knowledge-notebook-src\scripts\verify-vault.mjs")
  if ($LASTEXITCODE -ne 0) { throw "Restored Base verification failed" }

  $hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $resolvedOutput).Hash.ToLowerInvariant()
  $sidecar = "$resolvedOutput.sha256"
  [IO.File]::WriteAllText($sidecar, "$hash *$(Split-Path -Leaf $resolvedOutput)`n", [Text.UTF8Encoding]::new($false))
  [pscustomobject]@{
    Zip = $resolvedOutput
    Sidecar = $sidecar
    Bytes = (Get-Item -LiteralPath $resolvedOutput).Length
    SHA256 = $hash
    RestoredVault = $restoredVault
  } | ConvertTo-Json
}
finally {
  Remove-Item Env:KNOWLEDGE_NOTEBOOK_VAULT_ROOT -ErrorAction SilentlyContinue
  if (Test-Path -LiteralPath $taskRoot) {
    Assert-TaskPath $taskRoot
    Remove-Item -LiteralPath $taskRoot -Recurse -Force
  }
}
