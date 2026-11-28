import Header from "./Header";
import Hero from "./Hero";
import Features from "./Features";
import Footer from "./Footer";
import "./index.css";

const content = {
  brand: "Tidepool",
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    title: "Know the tide before you leave the dock.",
    text: "Tidepool puts tides, wind and your crew's float plan in one place, so small-boat days start with fewer surprises.",
    ctaLabel: "Join the beta",
    ctaDoneLabel: "You're on the list",
    doneMessage: "Thanks! We'll email you when your harbor is ready. Click again to undo.",
  },
  features: {
    heading: "Everything a day on the water needs",
    items: [
      { icon: "", title: "Tide windows", text: "See when your harbor is deep enough to launch and return, down to the hour." },
      { icon: "", title: "Wind alerts", text: "Get a message when gusts pass the limit you set for your boat." },
      { icon: "", title: "Shared float plans", text: "Tell your crew and one contact where you're going and when you'll be back." },
    ],
  },
  footer: {
    year: new Date().getFullYear(),
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Support", href: "#support" },
    ],
  },
};

export default function App() {
  return (
    <div className="tp" id="contact">
      <Header brand={content.brand} links={content.nav} />
      <Hero {...content.hero} />
      <Features {...content.features} />
      <Footer brand={content.brand} {...content.footer} />
    </div>
  );
}
