import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../services/api.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { markLessonComplete, readProgress } from "../services/learningProgress.js";

const speechLabels = {
  en: { read: "Read aloud", stop: "Stop reading", complete: "Mark lesson complete", done: "Lesson completed" },
  hi: { read: "ज़ोर से पढ़ें", stop: "पढ़ना रोकें", complete: "पाठ पूरा करें", done: "पाठ पूरा हुआ" },
  mr: { read: "मोठ्याने वाचा", stop: "वाचन थांबवा", complete: "धडा पूर्ण करा", done: "धडा पूर्ण झाला" },
};
const speechLanguages = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };

function splitSpeechText(text) {
  return text
    .replace(/([.!?।])\s+/g, "$1|")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
}

export default function LessonDetailPage() {
  const { lessonId } = useParams();
  const { t, language } = useLanguage();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(() => readProgress().completedLessons.includes(lessonId));
  const [speaking, setSpeaking] = useState(false);
  const speechQueue = useRef([]);
  const speechIndex = useRef(0);
  const labels = speechLabels[language] || speechLabels.en;

  useEffect(() => {
    let active = true;
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setLesson(null);
    setLoading(true);
    setError("");
    setCompleted(readProgress().completedLessons.includes(lessonId));

    api.get(`/lessons/${encodeURIComponent(lessonId)}`, { params: { language } })
      .then(({ data }) => {
        if (active) setLesson(data.data);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.status === 404 ? t("lessonMissing") : t("lessonLoadError"));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      window.speechSynthesis?.cancel();
    };
  }, [lessonId, language, t]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const readAloud = () => {
    if (!lesson || !("speechSynthesis" in window)) return;

    if (speaking) {
      speechQueue.current = [];
      speechIndex.current = 0;
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const text = `${lesson.title}. ${lesson.content}`;
    speechQueue.current = splitSpeechText(text);
    speechIndex.current = 0;
    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();
    const wantedLanguage = speechLanguages[language] || "en-IN";
    const voice = voices.find((item) => item.lang?.toLowerCase() === wantedLanguage.toLowerCase())
      || voices.find((item) => item.lang?.toLowerCase().startsWith(language));

    const speakNext = () => {
      if (speechIndex.current >= speechQueue.current.length) {
        setSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(speechQueue.current[speechIndex.current]);
      utterance.lang = wantedLanguage;
      if (voice) utterance.voice = voice;
      utterance.rate = 0.88;
      utterance.onend = () => {
        speechIndex.current += 1;
        speakNext();
      };
      utterance.onerror = () => {
        speechIndex.current += 1;
        if (speechIndex.current < speechQueue.current.length) speakNext();
        else setSpeaking(false);
      };
      window.speechSynthesis.speak(utterance);
    };

    setSpeaking(true);
    speakNext();
  };

  return (
    <article className="lesson-detail">
      <Link className="learning-back-link" to="/learn"><span aria-hidden="true">←</span> {t("allLessons")}</Link>
      {loading && <p className="learning-status" role="status">{t("loadingLesson")}</p>}
      {!loading && error && (
        <section className="information-panel" aria-live="polite">
          <p className="eyebrow">{t("lessonEyebrow")}</p>
          <h1>{t("lessonUnavailable")}</h1>
          <p>{error}</p>
        </section>
      )}
      {!loading && lesson && (
        <section className="lesson-reading" aria-labelledby="lesson-title">
          <p className="eyebrow">{t("lessonEyebrow")}</p>
          <h1 id="lesson-title">{lesson.title}</h1>
          <p className="lesson-reading-category">{t(`categories.${lesson.category}`)}</p>
          <div className="lesson-reading-content">
            {lesson.content.split(/\n\s*\n/).map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>{paragraph}</p>
            ))}
          </div>
          <div className="lesson-detail-actions">
            <button className="button button-outline" type="button" onClick={readAloud} disabled={!("speechSynthesis" in window)}>
              {speaking ? labels.stop : labels.read}
            </button>
            <button className="button button-primary" type="button" onClick={() => { markLessonComplete(lesson._id); setCompleted(true); }} disabled={completed}>
              {completed ? labels.done : labels.complete}
            </button>
            <Link className="button button-outline" to="/quiz">{t("safetySimulation")}</Link>
            <Link className="button button-outline" to="/learn">{t("backLessons")}</Link>
          </div>
        </section>
      )}
    </article>
  );
}
