# Security policy

Do not open a public issue containing device keys, Knowledge Sync invitations, server bundles, private notes, API credentials, server addresses tied to a private home network, or exploitable vulnerability details.

For a suspected vulnerability, use GitHub's private vulnerability reporting feature for this repository. Include the affected version, platform, minimal reproduction, impact, and whether credentials may have been exposed. Revoke an affected Knowledge Sync device immediately from another connected device.

The release process excludes `.obsidian/plugins/knowledge-sync/data.json`, server configuration, one-time invitations, workspace state, `.trash`, caches, and recovery directories. Release SHA-256 sidecars protect against accidental corruption; they are not a substitute for verifying that the GitHub account and release workflow remain trusted.

Only the versions listed in GitHub Releases are supported. The standalone HTML manual contains the current backup, recovery, privacy, and threat-model guidance.
