import { Link } from "react-router";
import FeatureCard from "../components/FeatureCard.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function HomePage() {
  const { t } = useLanguage();
  return <div className="home-page">
    <section className="welcome-panel" aria-labelledby="welcome-title"><div className="welcome-copy">
      <p className="eyebrow">{t("homeEyebrow")}</p><h1 id="welcome-title">{t("welcome")}</h1>
      <p className="tagline">{t("tagline")}</p><p className="welcome-note">{t("welcomeNote")}</p>
      <Link className="button button-primary" to="/learn">{t("startLearning")}</Link>
    </div><div className="welcome-art" aria-hidden="true"><span className="art-sun" /><span className="art-shield">✓</span><span className="art-spark art-spark-one">✦</span><span className="art-spark art-spark-two">✦</span></div></section>
    <section className="section-block" aria-labelledby="explore-title"><div className="section-heading"><div><p className="eyebrow">{t("smallSteps")}</p><h2 id="explore-title">{t("whatDo")}</h2></div></div>
      <div className="feature-grid"><FeatureCard to="/learn" icon="↗" title={t("learnCard")} description={t("learnDesc")} action={t("exploreLearning")} /><FeatureCard to="/practice" icon="◎" title={t("practiceCard")} description={t("practiceDesc")} action={t("explorePractice")} variant="lavender" /></div>
    </section>
    <div className="support-grid">
      <section className="tip-card" aria-labelledby="tip-title"><div className="tip-icon" aria-hidden="true"><span>✦</span></div><div><p className="eyebrow">{t("reminder")}</p><h2 id="tip-title">{t("dailyTip")}</h2><p>{t("dailyTipText")}</p><Link className="text-link" to="/safety">{t("moreSafety")} <span aria-hidden="true">→</span></Link></div></section>
      <section className="help-card" id="emergency-help" aria-labelledby="help-title"><div className="help-icon" aria-hidden="true">!</div><div><p className="eyebrow">{t("hereForYou")}</p><h2 id="help-title">{t("needHelp")}</h2><p>{t("helpText")}</p><Link className="button button-light" to="/safety">{t("visitCentre")}</Link></div></section>
    </div>
  </div>;
}
