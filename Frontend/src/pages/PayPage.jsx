import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function PayPage() {
  const { user } = useAuth(); const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();
  const [recipients,setRecipients]=useState([]), [recipientId,setRecipientId]=useState(""), [amount,setAmount]=useState(""), [note,setNote]=useState(""), [preview,setPreview]=useState(null), [message,setMessage]=useState(""), [error,setError]=useState(""), [busy,setBusy]=useState(false);
  useEffect(()=>{api.get("/transactions/recipients").then(({data})=>{const list=data.data||[];setRecipients(list);const requested=searchParams.get("recipient");if(requested&&list.some(person=>person.upiId===requested))setRecipientId(requested);}).catch(()=>setError(t("demoRecipientsError")));},[t,language,searchParams]);
  const getPreview=async(event)=>{event.preventDefault();setError("");setMessage("");setPreview(null);if(!user){setError(t("signInBeforePay"));return;}try{const {data}=await api.post("/transactions/preview",{recipientId,amount:Number(amount)});setPreview(data.data);}catch(e){setError(t("previewError"));}};
  const confirmPractice=async()=>{setBusy(true);setError("");setMessage("");try{const {data}=await api.post("/transactions/simulate",{recipientId,amount:Number(amount),note});setMessage(t("paymentRecorded",{amount:(data.data.amountPaise/100).toFixed(2),recipient:data.data.recipientName}));setPreview(null);setAmount("");setNote("");}catch(e){setError(t("saveError"));}finally{setBusy(false);}};
  return <section className="auth-page"><div className="auth-card">
    <p className="eyebrow">{t("paymentPractice")}</p><h1>{t("tryPayment")}</h1>
    <div className="simulation-notice" role="alert"><strong>{t("demoOnly")}</strong></div>
    {!user&&<p>{t("signInSave")} <Link to="/login">{t("signIn")}</Link></p>}
    <div className="pay-entry-links"><Link to="/scan">{language==="hi"?"QR स्कैन करें":language==="mr"?"QR स्कॅन करा":"Scan QR"}</Link><Link to="/contacts">{language==="hi"?"संपर्क देखें":language==="mr"?"संपर्क पहा":"Choose from contacts"}</Link></div>
    <form onSubmit={getPreview}>
      <label className="auth-field">{t("chooseRecipient")}<select value={recipientId} onChange={e=>{setRecipientId(e.target.value);setPreview(null);}} required><option value="">{t("selectRecipient")}</option>{recipients.map(r=><option key={r.upiId} value={r.upiId}>{r.name} · {r.upiId}</option>)}</select></label>
      <label className="auth-field">{t("amountRupees")}<input type="number" min="1" max="10000" step="0.01" value={amount} onChange={e=>{setAmount(e.target.value);setPreview(null);}} required /></label>
      <label className="auth-field">{t("noteOptional")}<input maxLength={120} value={note} onChange={e=>setNote(e.target.value)} /></label>
      <button className="button button-primary auth-submit" type="submit">{t("reviewPayment")}</button>
    </form>
    {preview&&<div className="scenario-feedback feedback-safe" aria-live="polite"><h2>{t("reviewConfirm")}</h2><p><strong>{t("recipient")}:</strong> {preview.recipientName}</p><p><strong>{t("demoId")}:</strong> {preview.demoUpiId}</p><p><strong>{t("amount")}:</strong> ₹{preview.amountRupees.toFixed(2)}</p><button className="button button-primary" type="button" onClick={confirmPractice} disabled={busy}>{busy?t("saving"):t("confirmDemo")}</button></div>}
    {message&&<p className="scenario-feedback feedback-safe" role="status">{message}</p>}{error&&<p className="form-error" role="alert">{error}</p>}
  </div></section>;
}
