import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApp } from "../app.js";
import lessonSeeds from "../data/lessonSeeds.js";

const lessonId = "507f1f77bcf86cd799439011";
const sampleLesson = {
  _id: lessonId,
  title: "Check before paying",
  language: "en",
  category: "before-you-tap",
  content: "Check the recipient and amount before paying.",
  order: 1,
};

const hindiLesson = {
  _id: "507f1f77bcf86cd799439012",
  title: "भुगतान से पहले जाँचें",
  language: "hi",
  category: "before-you-tap",
  content: "भुगतान से पहले प्राप्तकर्ता और राशि जाँचें।",
  order: 1,
};

let server;
let baseUrl;
let capturedFilter;
let failQueries = false;

const LessonModel = {
  find(filter) {
    capturedFilter = filter;
    return {
      select() {
        return this;
      },
      sort() {
        return this;
      },
      async lean() {
        if (failQueries) throw new Error("database detail must stay private");
        return [sampleLesson];
      },
    };
  },
  findById(id) {
    return {
      select() {
        return this;
      },
      async lean() {
        if (failQueries) throw new Error("database detail must stay private");
        return id === lessonId ? sampleLesson : null;
      },
    };
  },
  findOne(filter) {
    return {
      select() {
        return this;
      },
      async lean() {
        if (failQueries) throw new Error("database detail must stay private");
        return filter.language === "hi" &&
          filter.category === sampleLesson.category &&
          filter.order === sampleLesson.order
          ? hindiLesson
          : null;
      },
    };
  },
};

before(async () => {
  server = createApp({ LessonModel }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

test("GET /api/lessons filters by language and category", async () => {
  const response = await fetch(
    `${baseUrl}/api/lessons?language=hi&category=before-you-tap`,
  );

  assert.equal(response.status, 200);
  assert.deepEqual(capturedFilter, {
    language: "hi",
    category: "before-you-tap",
  });
  assert.deepEqual(await response.json(), {
    success: true,
    data: [sampleLesson],
  });
});

test("GET /api/lessons rejects unsupported and repeated filters", async () => {
  for (const query of [
    "language=fr",
    "category=unknown",
    "language=en&language=hi",
  ]) {
    const response = await fetch(`${baseUrl}/api/lessons?${query}`);
    assert.equal(response.status, 400);
    assert.equal((await response.json()).success, false);
  }
});

test("GET /api/lessons/:lessonId validates and returns a lesson", async () => {
  const response = await fetch(`${baseUrl}/api/lessons/${lessonId}`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    success: true,
    data: sampleLesson,
  });

  const invalidResponse = await fetch(`${baseUrl}/api/lessons/not-an-id`);
  assert.equal(invalidResponse.status, 400);
});

test("GET /api/lessons/:lessonId returns the matching translation when a language is requested", async () => {
  const response = await fetch(`${baseUrl}/api/lessons/${lessonId}?language=hi`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    success: true,
    data: hindiLesson,
  });
});

test("GET /api/lessons/:lessonId returns 404 for an unknown lesson", async () => {
  const response = await fetch(
    `${baseUrl}/api/lessons/507f1f77bcf86cd799439012`,
  );

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), {
    success: false,
    message: "Lesson not found.",
  });
});

test("lesson database errors return generic responses without internal details", async () => {
  failQueries = true;
  try {
    const listResponse = await fetch(`${baseUrl}/api/lessons?language=en`);
    assert.equal(listResponse.status, 500);
    assert.deepEqual(await listResponse.json(), {
      success: false,
      message: "Lessons are temporarily unavailable.",
    });

    const detailResponse = await fetch(`${baseUrl}/api/lessons/${lessonId}`);
    assert.equal(detailResponse.status, 500);
    assert.deepEqual(await detailResponse.json(), {
      success: false,
      message: "The lesson is temporarily unavailable.",
    });
  } finally {
    failQueries = false;
  }
});

test("sample lessons cover all supported languages without requesting credentials", () => {
  assert.equal(lessonSeeds.length, 9);
  assert.deepEqual(
    [...new Set(lessonSeeds.map((lesson) => lesson.language))].sort(),
    ["en", "hi", "mr"],
  );
  assert.ok(
    lessonSeeds.some((lesson) => /receiving money does not require/i.test(lesson.content)),
  );
  assert.ok(
    lessonSeeds.some((lesson) => /approving it and entering your UPI PIN authorizes/i.test(lesson.content)),
  );
});
