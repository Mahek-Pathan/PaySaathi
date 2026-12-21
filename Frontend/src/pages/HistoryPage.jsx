import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function HistoryPage() {
  const {user}=useAuth(); const {t,language}=useLanguage();
  const [items,setItems]=useState([]),[error,setError]=useState(""),[loading,setLoading]=useState(true);
  useEffect(()=>{if(!user){setLoading(false);return;}setLoading(true);api.get("/transactions").then(({data})=>setItems(data.data)).catch(()=>setError(t("historyError"))).finally(()=>setLoading(false));},[user,t,language]);
  if(!user)return <section className="auth-card"><h1>{t("signInHistory")}</h1><Link to="/login">{t("signIn")}</Link></section>;
  const locale=language==="hi"?"hi-IN":language==="mr"?"mr-IN":"en-IN";
  return <section className="learning-page"><header className="learning-heading"><p className="eyebrow">{t("yourActivity")}</p><h1>{t("transactionHistory")}</h1><p>{t("historyIntro")}</p></header>
    <div className="simulation-notice">{t("historyNotice")}</div>
    {loading&&<p role="status">{t("loadingHistory")}</p>}{error&&<p className="form-error" role="alert">{error}</p>}
    {!loading&&!error&&items.length===0&&<p>{t("noTransactions")} <Link to="/pay">{t("tryDemo")}</Link>.</p>}
    <div className="lesson-list">{items.map(item=><article className="lesson-card" key={item.id}><p className="lesson-category">{t("demo")} · {new Date(item.createdAt).toLocaleString(locale)}</p><h2>{item.recipientName}</h2><p>{item.demoUpiId}</p><p><strong>₹{(item.amountPaise/100).toFixed(2)}</strong> · {item.status==="simulated"?t("simulated"):item.status}</p>{item.note&&<p>{item.note}</p>}<p className="field-hint">{t("noTransfer")}</p></article>)}</div>
  </section>;
}
