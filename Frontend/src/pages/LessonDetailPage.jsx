import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../services/api.js";

export default function LessonDetailPage() {
  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLesson(null);
    setLoading(true);
    setError("");

    api
      .get(`/lessons/${encodeURIComponent(lessonId)}`)
      .then(({ data }) => {
        if (active) setLesson(data.data);
      })
      .catch((requestError) => {
        if (active) {
          setError(
            requestError.response?.status === 404
              ? "This lesson is no longer available."
              : "This lesson could not be loaded. Please try again in a moment.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [lessonId]);

  return (
    <article className="lesson-detail">
      <Link className="learning-back-link" to="/learn">
        <span aria-hidden="true">←</span> All lessons
      </Link>
      {loading && (
        <p className="learning-status" role="status">
          Loading lesson…
        </p>
      )}
      {!loading && error && (
        <section className="information-panel" aria-live="polite">
          <p className="eyebrow">LEARN DIGITAL PAYMENTS</p>
          <h1>Lesson unavailable</h1>
          <p>{error}</p>
        </section>
      )}
      {!loading && lesson && (
        <section className="lesson-reading" aria-labelledby="lesson-title">
          <p className="eyebrow">LEARN DIGITAL PAYMENTS</p>
          <h1 id="lesson-title">{lesson.title}</h1>
          <p className="lesson-reading-category">{lesson.category}</p>
          <div className="lesson-reading-content">
            {lesson.content.split(/\n\s*\n/).map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>{paragraph}</p>
            ))}
          </div>
          <div className="lesson-detail-actions">
            <Link className="button button-primary" to="/before-you-tap">
              Try a safety simulation
            </Link>
            <Link className="button button-outline" to="/learn">
              Back to all lessons
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}
