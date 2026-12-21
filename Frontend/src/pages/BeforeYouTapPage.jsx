import { useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import scenarioTranslations from "../data/beforeYouTapTranslations.js";
export default function BeforeYouTapPage({ practice = false }) {
  const {language,t}=useLanguage(); const scenarios=scenarioTranslations[language]||scenarioTranslations.en;
  const [activeIndex,setActiveIndex]=useState(0),[selectedAction,setSelectedAction]=useState("");
  const scenario=scenarios[activeIndex];
  const options=useMemo(()=>{const copy=[...scenario.options];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;},[scenario.id,language]);
  const selectedOption=options.find(option=>option.id===selectedAction);
  const actionWasSafe=selectedAction===scenario.safeAction;
  const selectScenario=(index)=>{setActiveIndex(index);setSelectedAction("");};
  return <section className="scenario-page" aria-labelledby="scenario-page-title">
    <header className="learning-heading"><p className="eyebrow">{t("pauseCheckChoose")}</p><h1 id="scenario-page-title">{practice?t("practiceTitle"):t("beforeTapTitle")}</h1><p>{practice?t("practiceIntro"):t("beforeTapIntro")}</p></header>
    <div className="simulation-notice" role="note"><span aria-hidden="true">i</span>{t("simulationOnly")}</div>
    <nav className="scenario-tabs" aria-label={t("situations")}>{scenarios.map((item,index)=><button aria-pressed={index===activeIndex} className={`scenario-tab${index===activeIndex?" active":""}`} key={item.id} onClick={()=>selectScenario(index)} type="button"><span className="scenario-number">{index+1}</span>{item.title}</button>)}</nav>
    <article className="scenario-card" aria-labelledby="scenario-title"><p className="lesson-category">{t("scenarioCount",{current:activeIndex+1,total:scenarios.length})}</p><h2 id="scenario-title">{scenario.title}</h2><p className="scenario-prompt">{scenario.prompt}</p><h3 className="scenario-question">{t("whatWould")}</h3>
      <div className="scenario-options">{options.map(option=><button aria-pressed={selectedAction===option.id} className={`scenario-option${selectedAction===option.id?" selected":""}`} key={option.id} onClick={()=>setSelectedAction(option.id)} type="button">{option.label}</button>)}</div>
      {selectedOption&&<div aria-live="polite" className={`scenario-feedback ${actionWasSafe?"feedback-safe":"feedback-caution"}`} role="status"><h3>{actionWasSafe?t("saferChoice"):t("pauseReconsider")}</h3><p>{selectedOption.feedback}</p></div>}
      <div className="scenario-controls"><button className="button button-outline" disabled={activeIndex===0} onClick={()=>selectScenario(activeIndex-1)} type="button">{t("previous")}</button>{activeIndex<scenarios.length-1?<button className="button button-primary" onClick={()=>selectScenario(activeIndex+1)} type="button">{t("next")}</button>:<button className="button button-primary" onClick={()=>selectScenario(0)} type="button">{t("startAgain")}</button>}</div>
    </article>
  </section>;
}
