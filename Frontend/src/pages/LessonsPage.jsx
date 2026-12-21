import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import api from "../services/api.js";

const categoryLabels = {
  "payment-basics": "Payment basics",
  "before-you-tap": "Before you tap",
  "scam-awareness": "Scam awareness",
  "emergency-safety": "Safety",
};

export default function LessonsPage() {
  const { language } = useOutletContext();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    api
      .get("/lessons", { params: { language } })
      .then(({ data }) => {
        if (active) setLessons(data.data);
      })
      .catch(() => {
        if (active) {
          setError("Lessons could not be loaded. Please try again in a moment.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [language, retry]);

  return (
    <section className="learning-page" aria-labelledby="lessons-title">
      <header className="learning-heading">
        <p className="eyebrow">LEARN AT YOUR OWN PACE</p>
        <h1 id="lessons-title">Learn Digital Payments</h1>
        <p>
          Short, practical lessons to help you understand digital payments and
          stay in control.
        </p>
      </header>

      <div className="simulation-notice">
        <span aria-hidden="true">i</span>
        These lessons are for learning only. PaySaathi never processes payments
        or asks for your banking credentials.
      </div>

      {loading && (
        <p className="learning-status" role="status">
          Loading lessons…
        </p>
      )}
      {!loading && error && (
        <div className="learning-error" role="alert">
          <p>{error}</p>
          <button
            className="button button-outline"
            onClick={() => setRetry((attempt) => attempt + 1)}
            type="button"
          >
            Retry
          </button>
        </div>
      )}
      {!loading && !error && lessons.length === 0 && (
        <p className="learning-status">
          No lessons are available in this language yet.
        </p>
      )}
      {!loading && !error && lessons.length > 0 && (
        <div className="lesson-list">
          {lessons.map((lesson) => (
            <article className="lesson-card" key={lesson._id}>
              <p className="lesson-category">
                {categoryLabels[lesson.category] ?? lesson.category}
              </p>
              <h2>{lesson.title}</h2>
              <p>{lesson.content}</p>
              <Link className="button button-outline" to={`/learn/${lesson._id}`}>
                Read lesson
              </Link>
            </article>
          ))}
        </div>
      )}
      <Link className="learning-back-link" to="/before-you-tap">
        Try a Before You Tap simulation <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
