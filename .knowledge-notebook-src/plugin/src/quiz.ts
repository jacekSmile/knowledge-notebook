import { MarkdownRenderChild, Notice, parseYaml } from "obsidian";
import { evaluateQuiz, type QuizDefinition } from "./quiz-core";

export { evaluateQuiz, type QuizDefinition } from "./quiz-core";

export function parseQuiz(source: string): QuizDefinition {
  const parsed = parseYaml(source) as Partial<QuizDefinition> | null;
  if (!parsed || !["true-false", "single", "multiple", "text"].includes(String(parsed.type))) {
    throw new Error("type 必须是 true-false、single、multiple 或 text。 ");
  }
  if (typeof parsed.question !== "string" || parsed.question.trim() === "") throw new Error("question 不能为空。");
  const definition = parsed as QuizDefinition;
  if (["single", "multiple"].includes(definition.type) && (!definition.options || definition.options.length < 2)) {
    throw new Error("选择题至少需要两个 options。");
  }
  if (definition.type === "multiple" && (!definition.answers || definition.answers.length === 0)) {
    throw new Error("多选题必须提供 answers。");
  }
  if (definition.type !== "multiple" && definition.answer === undefined) throw new Error("题目必须提供 answer。");
  return definition;
}

export class QuizRenderChild extends MarkdownRenderChild {
  constructor(container: HTMLElement, private readonly definition: QuizDefinition) {
    super(container);
  }

  override onload(): void {
    const root = this.containerEl.createDiv({ cls: "kn-quiz" });
    root.createEl("p", { cls: "kn-quiz__question", text: this.definition.question });
    const form = root.createEl("form");
    const field = form.createDiv({ cls: "kn-quiz__field" });
    const inputs: HTMLInputElement[] = [];

    if (this.definition.type === "true-false") {
      for (const [label, value] of [["正确", "true"], ["错误", "false"]] as const) {
        const row = field.createEl("label");
        const input = row.createEl("input", { type: "radio", attr: { name: "answer", value } });
        row.appendText(label);
        inputs.push(input);
      }
    } else if (this.definition.type === "single" || this.definition.type === "multiple") {
      for (const option of this.definition.options ?? []) {
        const row = field.createEl("label");
        const input = row.createEl("input", {
          type: this.definition.type === "single" ? "radio" : "checkbox",
          attr: { name: "answer", value: option },
        });
        row.appendText(option);
        inputs.push(input);
      }
    } else {
      inputs.push(field.createEl("input", { type: "text", attr: { autocomplete: "off", "aria-label": "输入答案" } }));
    }

    const actions = form.createDiv({ cls: "kn-quiz__actions" });
    const check = actions.createEl("button", { text: "检查答案", attr: { type: "submit" } });
    const hint = actions.createEl("button", { text: "提示", attr: { type: "button" } });
    const reveal = actions.createEl("button", { text: "显示答案", attr: { type: "button" } });
    const result = root.createDiv({ cls: "kn-quiz__result", attr: { "aria-live": "polite" } });
    let usedHint = false;
    let revealed = false;

    const currentValue = (): string | boolean | string[] => {
      if (this.definition.type === "multiple") return inputs.filter((input) => input.checked).map((input) => input.value);
      const value = inputs.find((input) => input.checked)?.value ?? inputs[0]?.value ?? "";
      if (this.definition.type === "true-false") return value === "true";
      return value;
    };
    const expectedText = (): string =>
      this.definition.type === "multiple" ? (this.definition.answers ?? []).join("、") : String(this.definition.answer ?? "");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const evaluation = evaluateQuiz(this.definition, currentValue(), usedHint, revealed);
      result.empty();
      result.createEl("strong", { text: evaluation.correct ? "正确。" : "尚未答对。" });
      result.appendText(` 建议在下方原生 SRS 按钮中选择 ${evaluation.recommendation}。`);
      if (this.definition.explanation) result.createEl("p", { text: this.definition.explanation });
      check.focus();
    });
    hint.addEventListener("click", () => {
      usedHint = true;
      new Notice(this.definition.hint || "本题没有额外提示。", 5000);
    });
    reveal.addEventListener("click", () => {
      revealed = true;
      result.setText(`答案：${expectedText()}。显示答案后建议选择 Again。`);
    });
  }
}
