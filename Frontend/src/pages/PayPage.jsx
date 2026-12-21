import { useEffect, useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router";

export default function PayPage() {
  const { user } = useAuth();
  const [recipients, setRecipients] = useState([]);
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/transactions/recipients").then(({ data }) => setRecipients(data.data))
      .catch(() => setError("Demo recipients could not be loaded. Please refresh."));
  }, []);

  const getPreview = async (event) => {
    event.preventDefault(); setError(""); setMessage(""); setPreview(null);
    if (!user) { setError("Please sign in before using the payment simulator."); return; }
    try {
      const { data } = await api.post("/transactions/preview", { recipientId, amount: Number(amount) });
      setPreview(data.data);
    } catch (e) { setError(e.response?.data?.message || "Could not prepare the demo payment."); }
  };

  const confirmDemo = async () => {
    setBusy(true); setError(""); setMessage("");
    try {
      const { data } = await api.post("/transactions/simulate", { recipientId, amount: Number(amount), note });
      setMessage(`Demo payment recorded for ₹${(data.data.amountPaise / 100).toFixed(2)} to ${data.data.recipientName}. No real money moved.`);
      setPreview(null); setAmount(""); setNote("");
    } catch (e) { setError(e.response?.data?.message || "The demo transaction could not be saved."); }
    finally { setBusy(false); }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">PAYMENT PRACTICE</p>
        <h1>Try a demo payment</h1>
        <div className="simulation-notice" role="alert"><strong>DEMO ONLY:</strong> This is not UPI. No bank account is connected and no money will be transferred. Never enter a real UPI PIN or OTP.</div>
        {!user && <p>Please <Link to="/login">sign in</Link> to save demo activity.</p>}
        <form onSubmit={getPreview}>
          <label className="auth-field">Choose a demo recipient
            <select value={recipientId} onChange={(e) => { setRecipientId(e.target.value); setPreview(null); }} required>
              <option value="">Select recipient</option>
              {recipients.map((r) => <option key={r.upiId} value={r.upiId}>{r.name} · {r.upiId}</option>)}
            </select>
          </label>
          <label className="auth-field">Amount in rupees
            <input type="number" min="1" max="10000" step="0.01" value={amount} onChange={(e) => { setAmount(e.target.value); setPreview(null); }} required />
          </label>
          <label className="auth-field">Note (optional)
            <input maxLength={120} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <button className="button button-primary auth-submit" type="submit">Review demo payment</button>
        </form>
        {preview && <div className="scenario-feedback feedback-safe" aria-live="polite">
          <h2>Review before confirming</h2>
          <p><strong>Recipient:</strong> {preview.recipientName}</p>
          <p><strong>Demo ID:</strong> {preview.demoUpiId}</p>
          <p><strong>Amount:</strong> ₹{preview.amountRupees.toFixed(2)}</p>
          <p>{preview.notice}</p>
          <button className="button button-primary" type="button" onClick={confirmDemo} disabled={busy}>{busy ? "Saving…" : "Confirm demo only"}</button>
        </div>}
        {message && <p className="scenario-feedback feedback-safe" role="status">{message}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
      </div>
    </section>
  );
}
