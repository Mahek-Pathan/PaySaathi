import { Router } from "express";
import Lesson, { lessonCategories } from "../models/Lesson.js";

const supportedLanguages = ["en", "hi", "mr"];
const publicLessonFields = "title language category content order";

const createLessonsRouter = ({ LessonModel = Lesson } = {}) => {
  const router = Router();

  router.get("/", async (req, res) => {
    const { language, category } = req.query;

    if (
      (language !== undefined &&
        (typeof language !== "string" ||
          !supportedLanguages.includes(language))) ||
      (category !== undefined &&
        (typeof category !== "string" ||
          !lessonCategories.includes(category)))
    ) {
      return res.status(400).json({
        success: false,
        message: "Unsupported lesson language or category.",
      });
    }

    try {
      const filter = {};
      if (language) filter.language = language;
      if (category) filter.category = category;

      const lessons = await LessonModel.find(filter)
        .select(publicLessonFields)
        .sort({ category: 1, order: 1 })
        .lean();

      return res.status(200).json({ success: true, data: lessons });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Lessons are temporarily unavailable.",
      });
    }
  });

  router.get("/:lessonId", async (req, res) => {
    const { lessonId } = req.params;
    const { language } = req.query;

    if (!/^[a-f\d]{24}$/i.test(lessonId)) {
      return res.status(400).json({
        success: false,
        message: "A valid lesson ID is required.",
      });
    }

    if (
      language !== undefined &&
      (typeof language !== "string" || !supportedLanguages.includes(language))
    ) {
      return res.status(400).json({
        success: false,
        message: "Unsupported lesson language.",
      });
    }

    try {
      const originalLesson = await LessonModel.findById(lessonId)
        .select(publicLessonFields)
        .lean();

      if (!originalLesson) {
        return res.status(404).json({
          success: false,
          message: "Lesson not found.",
        });
      }

      let lesson = originalLesson;
      if (language && language !== originalLesson.language) {
        const translatedLesson = await LessonModel.findOne({
          language,
          category: originalLesson.category,
          order: originalLesson.order,
        })
          .select(publicLessonFields)
          .lean();

        if (translatedLesson) lesson = translatedLesson;
      }

      return res.status(200).json({ success: true, data: lesson });
    } catch {
      return res.status(500).json({
        success: false,
        message: "The lesson is temporarily unavailable.",
      });
    }
  });

  return router;
};

export default createLessonsRouter;
