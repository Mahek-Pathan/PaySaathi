import Lesson from "./models/Lesson.js";
import lessonSeeds from "./data/lessonSeeds.js";

const seedLessons = async (LessonModel = Lesson) => {
  for (const lesson of lessonSeeds) {
    await LessonModel.findOneAndUpdate(
      {
        language: lesson.language,
        category: lesson.category,
        order: lesson.order,
      },
      { $setOnInsert: lesson },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }
};

export default seedLessons;
