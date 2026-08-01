import test from "node:test";
import assert from "node:assert/strict";
import { evaluateQuiz } from "../build/test-entry.mjs";

const base = { question: "q", type: "text", answer: "Object model", case_sensitive: false };
test("text answers are exact after documented normalization", () => {
  assert.equal(evaluateQuiz(base, "  object   model ").recommendation, "Good");
  assert.equal(evaluateQuiz(base, "object-model").recommendation, "Again");
  assert.equal(evaluateQuiz(base, "object model", true).recommendation, "Hard");
  assert.equal(evaluateQuiz(base, "object model", false, true).recommendation, "Again");
});
test("multiple answers are order independent but exact", () => {
  const quiz = { type: "multiple", question: "q", options: ["A", "B", "C"], answers: ["A", "C"] };
  assert.equal(evaluateQuiz(quiz, ["C", "A"]).correct, true);
  assert.equal(evaluateQuiz(quiz, ["A"]).correct, false);
  assert.equal(evaluateQuiz(quiz, ["A", "B", "C"]).correct, false);
});
test("true-false remains deterministic", () => {
  const quiz = { type: "true-false", question: "q", answer: true };
  assert.equal(evaluateQuiz(quiz, true).recommendation, "Good");
  assert.equal(evaluateQuiz(quiz, false).recommendation, "Again");
});
