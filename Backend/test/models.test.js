import assert from "node:assert/strict";
import { test } from "node:test";
import Lesson from "../models/Lesson.js";
import Scenario from "../models/Scenario.js";
import UserProgress from "../models/UserProgress.js";

test("Lesson accepts supported language and validates required content and order", () => {
  const lesson = new Lesson({
    title: "Check before paying",
    language: "en",
    category: "before-you-tap",
    content: "Review the payment request.",
    order: 1,
  });

  assert.equal(lesson.validateSync(), undefined);
  assert.equal(Lesson.schema.options.timestamps, true);

  const invalidLesson = new Lesson({
    title: "   ",
    language: "fr",
    category: "unknown",
    content: " ",
    order: 1.5,
  });
  const lessonError = invalidLesson.validateSync();

  assert.ok(lessonError.errors.title);
  assert.ok(lessonError.errors.language);
  assert.ok(lessonError.errors.category);
  assert.ok(lessonError.errors.content);
  assert.ok(lessonError.errors.order);
});

test("Scenario requires unique options and a correct answer that matches an option", () => {
  const scenario = new Scenario({
    title: "Unexpected collect request",
    language: "hi",
    description: "Someone asks you to approve a collect request.",
    options: [
      { id: "decline", text: "Decline and verify independently" },
      { id: "approve", text: "Approve immediately" },
    ],
    correctAnswer: "decline",
    explanation: "A collect request can take money from your account.",
    category: "collect-request",
  });

  assert.equal(scenario.validateSync(), undefined);
  assert.equal(Scenario.schema.options.timestamps, true);

  scenario.correctAnswer = "missing";
  scenario.options[1].id = "decline";
  const scenarioError = scenario.validateSync();

  assert.ok(scenarioError.errors.correctAnswer);
  assert.ok(scenarioError.errors.options);
});

test("UserProgress accepts anonymous UUID progress and validates score limits", () => {
  const progress = new UserProgress({
    userId: "550e8400-e29b-41d4-a716-446655440000",
    quizScores: [
      {
        category: "general-safety",
        score: 2,
        totalQuestions: 3,
      },
    ],
  });

  assert.equal(progress.validateSync(), undefined);
  assert.equal(progress.language, "en");
  assert.ok(progress.quizScores[0].completedAt);
  assert.equal(UserProgress.schema.options.timestamps, true);

  progress.userId = "not-a-uuid";
  progress.language = "fr";
  progress.quizScores[0].score = 4;
  const progressError = progress.validateSync();

  assert.ok(progressError.errors.userId);
  assert.ok(progressError.errors.language);
  assert.ok(progressError.errors["quizScores.0.score"]);
});
