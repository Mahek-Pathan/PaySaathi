import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function SafetyCentrePage() {
  const {t}=useLanguage();
  return <section className="learning-page" aria-labelledby="safety-title">
    <header className="learning-heading"><p className="eyebrow">{t("safety")}</p><h1 id="safety-title">{t("safetyTitle")}</h1><p>{t("safetyIntro")}</p></header>
    <div className="simulation-notice" role="note">{t("safetyReminder")}</div>
    <section className="information-panel" aria-labelledby="safety-steps"><h2 id="safety-steps">{t("safetySteps")}</h2>
      <ol><li>{t("safetyStep1")}</li><li>{t("safetyStep2")}</li><li>{t("safetyStep3")}</li><li>{t("safetyStep4")}</li></ol>
      <p><a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">cybercrime.gov.in</a></p>
      <Link className="button button-primary" to="/practice">{t("practiceTitle")}</Link>
    </section>
  </section>;
}
