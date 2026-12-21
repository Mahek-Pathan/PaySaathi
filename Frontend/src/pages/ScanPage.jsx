import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../services/api.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const copy = {
  en: { eyebrow:"SCAN & PAY", title:"Scan a PaySaathi QR", intro:"Point your camera at a PaySaathi QR code to identify the recipient.", start:"Start camera", stop:"Stop camera", unsupported:"QR scanning is not supported by this browser. Use a supported browser or enter a QR payload below.", permission:"Camera access was blocked or unavailable. Check browser permissions and try again.", loading:"Checking recipient…", manual:"QR text (for testing)", placeholder:"paysaathi://pay?upiId=amit-demo%40paysaathi", open:"Verify QR", invalid:"This is not a valid PaySaathi QR code. Only PaySaathi QR codes are accepted.", note:"For safety, ordinary UPI QR codes are not accepted. This app does not initiate real bank payments.", back:"Back home" },
  hi: { eyebrow:"स्कैन करें और भुगतान करें", title:"PaySaathi QR स्कैन करें", intro:"प्राप्तकर्ता की पहचान के लिए कैमरे को PaySaathi QR कोड पर रखें।", start:"कैमरा शुरू करें", stop:"कैमरा बंद करें", unsupported:"इस ब्राउज़र में QR स्कैनिंग उपलब्ध नहीं है। समर्थित ब्राउज़र इस्तेमाल करें या नीचे QR टेक्स्ट डालें।", permission:"कैमरे की अनुमति नहीं मिली। ब्राउज़र सेटिंग जांचें और फिर कोशिश करें।", loading:"प्राप्तकर्ता की जांच हो रही है…", manual:"QR टेक्स्ट (परीक्षण के लिए)", placeholder:"paysaathi://pay?upiId=amit-demo%40paysaathi", open:"QR जांचें", invalid:"यह मान्य PaySaathi QR कोड नहीं है। केवल PaySaathi QR स्वीकार किए जाते हैं।", note:"सुरक्षा के लिए सामान्य UPI QR स्वीकार नहीं किए जाते। यह ऐप असली बैंक भुगतान शुरू नहीं करता।", back:"होम पर वापस जाएँ" },
  mr: { eyebrow:"स्कॅन करा आणि पेमेंट करा", title:"PaySaathi QR स्कॅन करा", intro:"प्राप्तकर्त्याची ओळख पटवण्यासाठी कॅमेरा PaySaathi QR कोडकडे धरा.", start:"कॅमेरा सुरू करा", stop:"कॅमेरा बंद करा", unsupported:"या ब्राउझरमध्ये QR स्कॅनिंग उपलब्ध नाही. समर्थित ब्राउझर वापरा किंवा खाली QR मजकूर भरा.", permission:"कॅमेऱ्याची परवानगी मिळाली नाही. ब्राउझर सेटिंग तपासा आणि पुन्हा प्रयत्न करा.", loading:"प्राप्तकर्ता तपासत आहोत…", manual:"QR मजकूर (चाचणीसाठी)", placeholder:"paysaathi://pay?upiId=amit-demo%40paysaathi", open:"QR तपासा", invalid:"हा वैध PaySaathi QR कोड नाही. फक्त PaySaathi QR स्वीकारले जातात.", note:"सुरक्षेसाठी सामान्य UPI QR स्वीकारले जात नाहीत. हे अॅप खरे बँक पेमेंट सुरू करत नाही.", back:"मुख्यपृष्ठावर परत जा" }
};

export default function ScanPage() {
  const { language } = useLanguage();
  const c = copy[language] || copy.en;
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const frameRef = useRef(0);
  const [recipients,setRecipients] = useState([]);
  const [manual,setManual] = useState("");
  const [status,setStatus] = useState("");
  const [error,setError] = useState("");
  const [scanning,setScanning] = useState(false);
  useEffect(()=>{let active=true;api.get("/transactions/recipients").then(({data})=>{if(active)setRecipients(data.data||[]);}).catch(()=>{if(active)setError(c.permission);});return()=>{active=false;};},[c.permission]);
  const stopCamera = () => {
    if(frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current=0;
    streamRef.current?.getTracks().forEach(track=>track.stop());
    streamRef.current=null;
    if(videoRef.current) videoRef.current.srcObject=null;
    setScanning(false);
  };
  useEffect(()=>()=>{if(frameRef.current)cancelAnimationFrame(frameRef.current);streamRef.current?.getTracks().forEach(track=>track.stop());},[]);
  const acceptPayload = (raw) => {
    try {
      const url = new URL(raw.trim());
      if(url.protocol!=="paysaathi:" || url.hostname!=="pay") throw new Error("invalid");
      const upiId=url.searchParams.get("upiId");
      const recipient=recipients.find(person=>person.upiId===upiId);
      if(!recipient) throw new Error("invalid");
      stopCamera();
      navigate(`/pay?recipient=${encodeURIComponent(recipient.upiId)}`);
    } catch {
      setError(c.invalid);
    }
  };
  const startCamera = async () => {
    setError("");
    if(!("BarcodeDetector" in window)) { setError(c.unsupported); return; }
    try {
      const detector=new window.BarcodeDetector({formats:["qr_code"]});
      const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
      streamRef.current=stream;
      setScanning(true);
      if(videoRef.current){videoRef.current.srcObject=stream;await videoRef.current.play();}
      const scan=async()=>{
        if(!videoRef.current||videoRef.current.readyState<2){frameRef.current=requestAnimationFrame(scan);return;}
        try {
          const codes=await detector.detect(videoRef.current);
          if(codes.length){acceptPayload(codes[0].rawValue);return;}
        } catch {}
        frameRef.current=requestAnimationFrame(scan);
      };
      frameRef.current=requestAnimationFrame(scan);
    } catch { stopCamera(); setError(c.permission); }
  };
  return <section className="scan-page">
    <header className="learning-heading"><p className="eyebrow">{c.eyebrow}</p><h1>{c.title}</h1><p>{c.intro}</p></header>
    <div className="scan-card">
      <div className="scan-viewport">{scanning?<video ref={videoRef} className="scan-video" muted playsInline/>:<div className="scan-placeholder" aria-hidden="true"><span>▦</span><small>QR</small></div>}</div>
      <div className="scan-actions"><button className="button button-primary" type="button" onClick={scanning?stopCamera:startCamera}>{scanning?c.stop:c.start}</button></div>
      {status&&<p role="status">{status}</p>}
      {error&&<p className="form-error" role="alert">{error}</p>}
      <p className="scan-note">{c.note}</p>
    </div>
    <details className="scan-manual"><summary>{c.manual}</summary><form onSubmit={e=>{e.preventDefault();acceptPayload(manual);}}><label className="auth-field"><span className="sr-only">{c.manual}</span><input value={manual} onChange={e=>setManual(e.target.value)} placeholder={c.placeholder}/></label><button className="button button-outline" type="submit">{c.open}</button></form></details>
    <Link className="learning-back-link" to="/">{c.back}</Link>
  </section>;
}
