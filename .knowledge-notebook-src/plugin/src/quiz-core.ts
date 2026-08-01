export type QuizType = "true-false" | "single" | "multiple" | "text";
export type Recommendation = "Again" | "Hard" | "Good";

export interface QuizDefinition {
  type: QuizType;
  question: string;
  options?: string[];
  answer?: string | boolean;
  answers?: string[];
  hint?: string;
  explanation?: string;
  case_sensitive?: boolean;
  ignore_characters?: string;
}

export interface Evaluation {
  correct: boolean;
  recommendation: Recommendation;
  normalizedExpected: string[];
  normalizedActual: string[];
}

function normalize(value: unknown, definition: QuizDefinition): string {
  let result = String(value ?? "").normalize("NFKC").trim().replace(/\s+/gu, " ");
  if (!definition.case_sensitive) result = result.toLocaleLowerCase();
  for (const character of definition.ignore_characters ?? "") result = result.split(character).join("");
  return result;
}

export function evaluateQuiz(
  definition: QuizDefinition,
  response: string | boolean | string[],
  usedHint = false,
  revealed = false,
): Evaluation {
  const expectedRaw = definition.type === "multiple" ? definition.answers ?? [] : [definition.answer ?? ""];
  const actualRaw = Array.isArray(response) ? response : [response];
  const expected = expectedRaw.map((value) => normalize(value, definition)).sort();
  const actual = actualRaw.map((value) => normalize(value, definition)).filter(Boolean).sort();
  const correct = expected.length === actual.length && expected.every((value, index) => value === actual[index]);
  return {
    correct,
    recommendation: !correct || revealed ? "Again" : usedHint ? "Hard" : "Good",
    normalizedExpected: expected,
    normalizedActual: actual,
  };
}
