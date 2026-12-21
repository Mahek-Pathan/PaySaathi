import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function HistoryPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    api.get("/transactions").then(({ data }) => setItems(data.data))
      .catch(() => setError("Transaction history could not be loaded."))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <section className="auth-card"><h1>Sign in to view history</h1><Link to="/login">Sign in</Link></section>;
  return <section className="learning-page">
    <header className="learning-heading"><p className="eyebrow">YOUR DEMO ACTIVITY</p><h1>Transaction history</h1><p>Only simulated PaySaathi practice transactions appear here.</p></header>
    <div className="simulation-notice">These entries are demonstrations, not bank transactions or payment confirmations.</div>
    {loading && <p role="status">Loading history…</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    {!loading && !error && items.length === 0 && <p>No demo transactions yet. <Link to="/pay">Try a demo payment</Link>.</p>}
    <div className="lesson-list">{items.map((item) => <article className="lesson-card" key={item.id}>
      <p className="lesson-category">DEMO · {new Date(item.createdAt).toLocaleString()}</p>
      <h2>{item.recipientName}</h2><p>{item.demoUpiId}</p>
      <p><strong>₹{(item.amountPaise / 100).toFixed(2)}</strong> · {item.status}</p>
      {item.note && <p>{item.note}</p>}
      <p className="field-hint">No real money transferred</p>
    </article>)}</div>
  </section>;
}
