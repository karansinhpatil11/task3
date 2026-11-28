export default function FeatureCard({ icon, title, text }) {
  return (
    <article className="card">
      <span className="ic" aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
