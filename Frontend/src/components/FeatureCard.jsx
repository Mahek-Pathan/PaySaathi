import { Link } from "react-router";

export default function FeatureCard({
  to,
  icon,
  title,
  description,
  action,
  variant = "default",
}) {
  return (
    <article className={`feature-card feature-card-${variant}`}>
      <span className="feature-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="feature-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <Link className="text-link" to={to}>
          {action} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
