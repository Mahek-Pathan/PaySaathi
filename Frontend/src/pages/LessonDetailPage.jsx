import { useEffect,useState } from "react";
import { Link,useParams } from "react-router";
import api from "../services/api.js";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function LessonDetailPage() {
  const {lessonId}=useParams(); const {t}=useLanguage(); const [lesson,setLesson]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState("");
  useEffect(()=>{let active=true;setLesson(null);setLoading(true);setError("");api.get(`/lessons/${encodeURIComponent(lessonId)}`).then(({data})=>{if(active)setLesson(data.data);}).catch(e=>{if(active)setError(e.response?.status===404?t("lessonMissing"):t("lessonLoadError"));}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[lessonId,t]);
  return <article className="lesson-detail"><Link className="learning-back-link" to="/learn"><span aria-hidden="true">←</span> {t("allLessons")}</Link>
    {loading&&<p className="learning-status" role="status">{t("loadingLesson")}</p>}
    {!loading&&error&&<section className="information-panel" aria-live="polite"><p className="eyebrow">{t("lessonEyebrow")}</p><h1>{t("lessonUnavailable")}</h1><p>{error}</p></section>}
    {!loading&&lesson&&<section className="lesson-reading" aria-labelledby="lesson-title"><p className="eyebrow">{t("lessonEyebrow")}</p><h1 id="lesson-title">{lesson.title}</h1><p className="lesson-reading-category">{t(`categories.${lesson.category}`)}</p><div className="lesson-reading-content">{lesson.content.split(/\n\s*\n/).map((paragraph,index)=><p key={`${index}-${paragraph}`}>{paragraph}</p>)}</div><div className="lesson-detail-actions"><Link className="button button-primary" to="/before-you-tap">{t("safetySimulation")}</Link><Link className="button button-outline" to="/learn">{t("backLessons")}</Link></div></section>}
  </article>;
}
