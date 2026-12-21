import { Link } from "react-router";

export default function InformationPage({
  title,
  description,
  linkTo = "/",
  linkLabel = "Back to Home",
}) {
  return (
    <section className="information-panel" aria-labelledby="information-title">
      <p className="eyebrow">PAYSAATHI</p>
      <h1 id="information-title">{title}</h1>
      <p>{description}</p>
      <Link className="button button-primary" to={linkTo}>
        {linkLabel}
      </Link>
    </section>
  );
}
