import mongoose from "mongoose";

export const lessonCategories = [
  "before-you-tap",
  "payment-basics",
  "scam-awareness",
  "emergency-safety",
];

const lessonSchema = new mongoose.Schema(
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
    category: {
      type: String,
      required: true,
      enum: lessonCategories,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    order: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Order must be a whole number.",
      },
    },
  },
  { timestamps: true },
);

lessonSchema.index({ language: 1, category: 1, order: 1 });

const Lesson =
  mongoose.models.Lesson || mongoose.model("Lesson", lessonSchema);

export default Lesson;
