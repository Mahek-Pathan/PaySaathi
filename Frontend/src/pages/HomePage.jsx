import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

const dashboardCopy = {
  en: { greeting: "YOUR PAYSAATHI", title: "Payments, made simpler.", subtitle: "A clearer, calmer way to practise everyday digital payments.", send: "Send money", scan: "Scan & pay", contacts: "People", history: "Transaction history", learn: "Learn", safety: "Safety centre", shortcuts: "QUICK ACCESS", shortcutsTitle: "What would you like to do?", account: "ACCOUNT OVERVIEW", accountTitle: "Your PaySaathi account", accountText: "Your account and payment activity are kept together in one place.", accountTag: "Practice account", recent: "YOUR ACTIVITY", recentTitle: "Stay on top of your payments", recentText: "Review payment activity and check each transaction whenever you need to.", viewHistory: "View history", safetyTitle: "A safer way to pay", safetyText: "Take a moment to verify the person and amount before confirming any payment.", safetyLink: "View safety guidance", notice: "PaySaathi is currently a payment practice environment. It is not connected to UPI or a bank, and no real money moves." },
  hi: { greeting: "आपका PAYSAATHI", title: "भुगतान अब और आसान।", subtitle: "डिजिटल भुगतान का अभ्यास करने का सरल और सहज तरीका।", send: "पैसे भेजें", scan: "स्कैन करके भुगतान", contacts: "लोग", history: "लेन-देन का इतिहास", learn: "सीखें", safety: "सुरक्षा केंद्र", shortcuts: "त्वरित विकल्प", shortcutsTitle: "आप क्या करना चाहेंगे?", account: "खाता विवरण", accountTitle: "आपका PaySaathi खाता", accountText: "आपका खाता और भुगतान गतिविधि एक ही जगह पर।", accountTag: "अभ्यास खाता", recent: "आपकी गतिविधि", recentTitle: "अपने भुगतानों पर नज़र रखें", recentText: "अपनी भुगतान गतिविधि और हर लेन-देन की जानकारी देखें।", viewHistory: "इतिहास देखें", safetyTitle: "अधिक सुरक्षित भुगतान", safetyText: "भुगतान की पुष्टि करने से पहले व्यक्ति और राशि की जांच करें।", safetyLink: "सुरक्षा जानकारी देखें", notice: "PaySaathi अभी भुगतान अभ्यास के लिए है। यह UPI या बैंक से जुड़ा नहीं है और असली पैसे ट्रांसफर नहीं करता।" },
  mr: { greeting: "तुमचे PAYSAATHI", title: "पेमेंट आता अधिक सोपे.", subtitle: "डिजिटल पेमेंटचा सराव करण्याचा सोपा आणि सहज मार्ग.", send: "पैसे पाठवा", scan: "स्कॅन करून पेमेंट", contacts: "लोक", history: "व्यवहारांचा इतिहास", learn: "शिका", safety: "सुरक्षा केंद्र", shortcuts: "जलद पर्याय", shortcutsTitle: "तुम्हाला काय करायचे आहे?", account: "खात्याचा आढावा", accountTitle: "तुमचे PaySaathi खाते", accountText: "तुमचे खाते आणि पेमेंटची माहिती एकाच ठिकाणी.", accountTag: "सराव खाते", recent: "तुमची कृती", recentTitle: "तुमच्या पेमेंटवर लक्ष ठेवा", recentText: "पेमेंटची माहिती आणि प्रत्येक व्यवहार तपासा.", viewHistory: "इतिहास पहा", safetyTitle: "अधिक सुरक्षित पेमेंट", safetyText: "पेमेंट निश्चित करण्यापूर्वी व्यक्ती आणि रक्कम तपासा.", safetyLink: "सुरक्षा माहिती पहा", notice: "PaySaathi सध्या पेमेंट सरावासाठी आहे. ते UPI किंवा बँकेशी जोडलेले नाही आणि खरे पैसे पाठवत नाही." }
};

function ActionCard({ to, icon, title, description, primary = false }) {
  return <Link className={`dashboard-action${primary ? " dashboard-action-primary" : ""}`} to={to}>
    <span className="dashboard-action-icon" aria-hidden="true">{icon}</span>
    <span className="dashboard-action-copy"><strong>{title}</strong><small>{description}</small></span>
    <span className="dashboard-action-arrow" aria-hidden="true">↗</span>
  </Link>;
}

export default function HomePage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const c = dashboardCopy[language] || dashboardCopy.en;
  const firstName = user?.fullName?.trim()?.split(/\s+/)[0];
  return <div className="dashboard-page">
    <section className="dashboard-hero">
      <div className="dashboard-hero-copy">
        <p className="eyebrow">{c.greeting}</p>
        <h1>{firstName ? `${t("welcome")}, ${firstName}` : c.title}</h1>
        <p>{c.subtitle}</p>
        <Link className="button button-primary dashboard-main-cta" to="/pay"><span aria-hidden="true">↗</span>{c.send}</Link>
      </div>
      <div className="dashboard-hero-art" aria-hidden="true">
        <div className="hero-orbit hero-orbit-one"></div><div className="hero-orbit hero-orbit-two"></div>
        <div className="hero-phone"><div className="hero-phone-speaker"></div><div className="hero-phone-mark">P</div><div className="hero-phone-line"></div><div className="hero-phone-line short"></div><div className="hero-phone-check">✓</div></div>
      </div>
    </section>

    <section className="dashboard-section" aria-labelledby="quick-title">
      <div className="dashboard-section-heading"><div><p className="eyebrow">{c.shortcuts}</p><h2 id="quick-title">{c.shortcutsTitle}</h2></div></div>
      <div className="dashboard-actions-grid">
        <ActionCard to="/pay" icon="↗" title={c.send} description={language === "hi" ? "UPI ID से प्राप्तकर्ता चुनें" : language === "mr" ? "UPI ID वापरून प्राप्तकर्ता निवडा" : "Choose a recipient using their UPI ID"} primary />
        <ActionCard to="/history" icon="◷" title={c.history} description={language === "hi" ? "अपने भुगतान देखें" : language === "mr" ? "तुमची पेमेंट पहा" : "Review your payment activity"} />
        <ActionCard to="/learn" icon="▤" title={c.learn} description={language === "hi" ? "डिजिटल भुगतान समझें" : language === "mr" ? "डिजिटल पेमेंट समजून घ्या" : "Understand digital payments"} />
        <ActionCard to="/safety" icon="◇" title={c.safety} description={language === "hi" ? "सुरक्षित रहने के तरीके" : language === "mr" ? "सुरक्षित राहण्याचे मार्ग" : "Guidance to help you stay safe"} />
      </div>
    </section>

    <section className="dashboard-summary-grid">
      <article className="dashboard-summary-card account-summary">
        <div className="summary-icon" aria-hidden="true">▣</div><p className="eyebrow">{c.account}</p><h2>{c.accountTitle}</h2><p>{c.accountText}</p><span className="account-status">{c.accountTag}</span>
      </article>
      <article className="dashboard-summary-card activity-summary">
        <div className="summary-icon" aria-hidden="true">◷</div><p className="eyebrow">{c.recent}</p><h2>{c.recentTitle}</h2><p>{c.recentText}</p><Link className="text-link" to="/history">{c.viewHistory} <span aria-hidden="true">→</span></Link>
      </article>
    </section>

    <section className="dashboard-safety-strip">
      <div className="safety-strip-icon" aria-hidden="true">✓</div><div><h2>{c.safetyTitle}</h2><p>{c.safetyText}</p><Link to="/safety">{c.safetyLink} →</Link></div>
    </section>
    <p className="dashboard-disclosure">{c.notice}</p>
  </div>;
}
