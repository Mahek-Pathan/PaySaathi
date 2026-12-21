import mongoose from "mongoose";

const scenarioCategories = [
  "payment-request",
  "collect-request",
  "qr-code",
  "otp-scam",
  "impersonation",
  "general-safety",
];

const optionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
  },
  { _id: false },
);

const scenarioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    language: {
      type: String,
      required: true,
      enum: ["en", "hi", "mr"],
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    options: {
      type: [optionSchema],
      required: true,
      validate: [
        {
          validator: (options) => options.length >= 2 && options.length <= 5,
          message: "A scenario must have between 2 and 5 options.",
        },
        {
          validator: (options) =>
            new Set(options.map((option) => option.id)).size === options.length,
          message: "Scenario option IDs must be unique.",
        },
      ],
    },
    correctAnswer: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (answer) {
          return this.options.some((option) => option.id === answer);
        },
        message: "Correct answer must match one of the scenario option IDs.",
      },
    },
    explanation: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    category: {
      type: String,
      required: true,
      enum: scenarioCategories,
    },
  },
  { timestamps: true },
);

scenarioSchema.index({ language: 1, category: 1 });

const Scenario =
  mongoose.models.Scenario || mongoose.model("Scenario", scenarioSchema);

export default Scenario;
