import { Link } from "react-router-dom";
import PublicShell from "../components/PublicShell.jsx";

const CULTURE = [
  {
    title: "Our Culture",
    text: "Grow Together",
    icon: <img src="/icon-gem.png" alt="" />,
  },
  {
    title: "Our Culture",
    text: "Grow Together",
    icon: <img src="/icon-jewelry.png" alt="" />,
  },
  {
    title: "Our Culture",
    text: "Grow Together",
    icon: <img src="/icon-rocket.png" alt="" />,
  },
];

export default function Home() {
  return (
    <PublicShell>
      <section className="hero">
        <div className="hero-stage">
          <img className="hero-shape" src="/hero-shape.png" alt="" />
          <div className="hero-copy">
            <h1>Build Your Future With Us</h1>
            <p>Join our talented team and be part of something bigger</p>
            <Link to="/careers" className="pub-btn">
              Explore Jobs
            </Link>
          </div>
          <div className="hero-photo">
            <img src="/office-night.jpg" alt="HR Nova office" />
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About Our Company</h2>
        <p>
          We are a forward-thinking company committed to innovation,
          collaboration, and growth. Our people are our greatest asset, and we
          believe in creating an inspiring work environment.
        </p>
        <div className="culture-grid">
          {CULTURE.map((item, index) => (
            <article className="culture-card" key={index}>
              <span className="culture-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
