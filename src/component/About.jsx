import aboutImg from "../assets/about/Hostiko-hosting-img.png";

const strengths = [
  {
    icon: "ri-brush-2-line",
    title: "UI that feels intentional",
    text: "Interfaces are designed for clarity, rhythm, and a polished first impression.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Secure app foundations",
    text: "Authentication, API structure, validation, and deployment details get real attention.",
  },
  {
    icon: "ri-speed-up-line",
    title: "Performance minded",
    text: "I focus on responsive layouts, fast loading, and smooth interactions across screens.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-container about-section">
      <div className="about-visual reveal">
        <div className="visual-panel">
          <img src={aboutImg} alt="Modern web application illustration" />
        </div>
      </div>

      <div className="about-copy reveal">
        <span className="section-kicker">About Me</span>
        <h2 className="section-title">A developer who cares about both craft and outcomes.</h2>
        <p className="section-copy">
          I am a full-stack developer who enjoys the full journey of a product:
          shaping the interface, wiring the backend, and making the experience
          feel dependable. My work blends React, TypeScript, Node.js, MongoDB,
          SQL, and practical problem solving. I graduated in 2025 with a B.Tech
          in Computer Science & Information Technology from IES IPS Academy,
          Indore, and have worked with product teams at HealthifyMe, B.T.
          Investments, and Yahweh Innovations.
        </p>

        <div className="strength-grid">
          {strengths.map((item) => (
            <article className="mini-card" key={item.title}>
              <i className={item.icon}></i>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
