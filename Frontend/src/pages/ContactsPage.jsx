import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import api from "../services/api.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const copy = {
  en: { eyebrow:"PEOPLE", title:"Pay people", intro:"Choose a saved PaySaathi contact to continue.", search:"Search by name or UPI ID", loading:"Loading contacts…", empty:"No matching contacts found.", pay:"Pay", note:"These are PaySaathi practice recipients, not real UPI accounts.", error:"Contacts could not be loaded. Please try again." },
  hi: { eyebrow:"संपर्क", title:"लोगों को पैसे भेजें", intro:"आगे बढ़ने के लिए PaySaathi संपर्क चुनें।", search:"नाम या UPI ID से खोजें", loading:"संपर्क लोड हो रहे हैं…", empty:"कोई संपर्क नहीं मिला।", pay:"भुगतान करें", note:"ये PaySaathi अभ्यास संपर्क हैं, असली UPI खाते नहीं।", error:"संपर्क लोड नहीं हो सके। कृपया फिर कोशिश करें।" },
  mr: { eyebrow:"संपर्क", title:"लोकांना पैसे पाठवा", intro:"पुढे जाण्यासाठी PaySaathi संपर्क निवडा.", search:"नाव किंवा UPI ID शोधा", loading:"संपर्क लोड होत आहेत…", empty:"जुळणारे संपर्क सापडले नाहीत.", pay:"पेमेंट करा", note:"हे PaySaathi सरावासाठीचे संपर्क आहेत, खरे UPI खाते नाहीत.", error:"संपर्क लोड करता आले नाहीत. पुन्हा प्रयत्न करा." }
};

export default function ContactsPage() {
  const { language } = useLanguage();
  const c = copy[language] || copy.en;
  const [contacts,setContacts] = useState([]);
  const [query,setQuery] = useState("");
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  useEffect(() => { let active=true; api.get("/transactions/recipients").then(({data})=>{if(active)setContacts(data.data || []);}).catch(()=>{if(active)setError(c.error);}).finally(()=>{if(active)setLoading(false);}); return ()=>{active=false;}; }, [c.error]);
  const filtered = useMemo(()=>contacts.filter(person=>`${person.name} ${person.upiId}`.toLowerCase().includes(query.trim().toLowerCase())),[contacts,query]);
  return <section className="contacts-page">
    <header className="learning-heading"><p className="eyebrow">{c.eyebrow}</p><h1>{c.title}</h1><p>{c.intro}</p></header>
    <label className="contact-search"><span className="sr-only">{c.search}</span><span aria-hidden="true">⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={c.search}/></label>
    <p className="contacts-note">{c.note}</p>
    {loading&&<p role="status">{c.loading}</p>}
    {error&&<p className="form-error" role="alert">{error}</p>}
    {!loading&&!error&&filtered.length===0&&<p className="contacts-empty">{c.empty}</p>}
    <div className="contacts-list">{filtered.map(person=><article className="contact-row" key={person.upiId}>
      <span className="contact-avatar" aria-hidden="true">{person.name?.trim()?.charAt(0)?.toUpperCase() || "?"}</span>
      <span className="contact-details"><strong>{person.name}</strong><small>{person.upiId}</small></span>
      <Link className="button button-primary contact-pay" to={`/pay?recipient=${encodeURIComponent(person.upiId)}`}>{c.pay}</Link>
    </article>)}</div>
  </section>;
}
