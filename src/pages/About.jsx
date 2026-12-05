import PublicShell from "../components/PublicShell.jsx";

const POINTS = [
  {
    title: "Our Culture",
    text: "Grow Together",
    icon: <img src="/icon-gem.png" alt="" />,
  },
  {
    title: "Our People",
    text: "Grow Together",
    icon: <img src="/icon-jewelry.png" alt="" />,
  },
  {
    title: "Our Future",
    text: "Grow Together",
    icon: <img src="/icon-rocket.png" alt="" />,
  },
];

export default function About() {
  return (
    <PublicShell>
      <img className="page-shape shape-about-a" src="/star-2.png" alt="" />
      <img className="page-shape shape-about-b" src="/star-2.png" alt="" />
      <section className="jobs-wrap decor-page">
        <section className="jobs-hero">
          <h1>About Us</h1>
          <p>The people behind HR Nova</p>
        </section>

        <section className="about-body">
          <h2>About Our Company</h2>
          <p>
            We are a forward-thinking company committed to innovation,
            collaboration, and growth. Our people are our greatest asset, and we
            believe in creating an inspiring work environment.
          </p>
          <div className="culture-grid">
            {POINTS.map((item) => (
              <article className="culture-card" key={item.title}>
                <span className="culture-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </PublicShell>
  );
}
