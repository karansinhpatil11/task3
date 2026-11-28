import FeatureCard from "./FeatureCard";

export default function Features({ heading, items }) {
  return (
    <section className="wrap feat" id="features">
      <h2>{heading}</h2>
      <div className="grid">
        {items.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </section>
  );
}
