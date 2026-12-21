import mongoose from "mongoose";

const quizScoreSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "payment-request",
        "collect-request",
        "qr-code",
        "otp-scam",
        "impersonation",
        "general-safety",
      ],
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (score) {
          return (
            Number.isInteger(score) &&
            Number.isInteger(this.totalQuestions) &&
            score <= this.totalQuestions
          );
        },
        message: "Score must be a whole number no greater than total questions.",
      },
    },
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Total questions must be a whole number.",
      },
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      match: [
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        "User ID must be an anonymous UUID v4.",
      ],
    },
    language: {
      type: String,
      required: true,
      enum: ["en", "hi", "mr"],
      default: "en",
    },
    completedLessonIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Lesson",
        },
      ],
      default: [],
      validate: {
        validator: (lessonIds) =>
          new Set(lessonIds.map((id) => id.toString())).size === lessonIds.length,
        message: "Completed lesson IDs must not contain duplicates.",
      },
    },
    quizScores: {
      type: [quizScoreSchema],
      default: [],
    },
  },
  { timestamps: true },
);

const UserProgress =
  mongoose.models.UserProgress ||
  mongoose.model("UserProgress", userProgressSchema);

export default UserProgress;
