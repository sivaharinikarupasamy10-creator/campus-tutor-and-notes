import { describe, expect, it } from "vitest";
import { questions, scoreQuiz } from "@/lib/quiz";

describe("scoreQuiz", () => {
  it("counts only correct answers", () => {
    const all = questions.map((q) => q.answer);
    expect(scoreQuiz(all)).toBe(questions.length);
    expect(scoreQuiz(all.map((a) => (a + 1) % 4))).toBe(0);
  });
});
