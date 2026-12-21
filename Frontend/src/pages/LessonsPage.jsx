import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext.jsx";
import api from "../services/api.js";\nimport { readProgress } from "../services/learningProgress.js";
export default function LessonsPage() {
  const {language,t}=useLanguage(); const [lessons,setLessons]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[retry,setRetry]=useState(0);
  useEffect(()=>{let active=true;setLoading(true);setError("");api.get("/lessons",{params:{language}}).then(({data})=>{if(active)setLessons(data.data);}).catch(()=>{if(active)setError(t("lessonsError"));}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[language,retry,t]);
  return <section className="learning-page" aria-labelledby="lessons-title"><header className="learning-heading"><p className="eyebrow">{t("learnPace")}</p><h1 id="lessons-title">{t("learnTitle")}</h1><p>{t("learnIntro")}</p></header>
    <div className="simulation-notice"><span aria-hidden="true">i</span>{t("lessonNotice")}</div>
    {loading&&<p className="learning-status" role="status">{t("loadingLessons")}</p>}
    {!loading&&error&&<div className="learning-error" role="alert"><p>{error}</p><button className="button button-outline" onClick={()=>setRetry(n=>n+1)} type="button">{t("retry")}</button></div>}
    {!loading&&!error&&lessons.length===0&&<p className="learning-status">{t("noLessons")}</p>}
    {!loading&&!error&&lessons.length>0&&<div className="lesson-list">{lessons.map(lesson=><article className="lesson-card" key={lesson._id}><p className="lesson-category">{t(`categories.${lesson.category}`)}</p><h2>{lesson.title}</h2><p>{lesson.content}</p><p className="lesson-complete-status">{readProgress().completedLessons.includes(lesson._id) ? (language === "hi" ? "पूरा किया गया" : language === "mr" ? "पूर्ण" : "Completed") : ""}</p><Link className="button button-outline" to={`/learn/${lesson._id}`}>{t("readLesson")}</Link></article>)}</div>}
    <Link className="learning-back-link" to="/before-you-tap">{t("trySimulation")} <span aria-hidden="true">→</span></Link>
  </section>;
}
