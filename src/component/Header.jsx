import headerImg from "../assets/PICS/shivam.jpg";

const quickStats = [
  { value: "20+", label: "Projects shipped" },
  { value: "2+", label: "Years building" },
  { value: "MERN", label: "Primary stack" },
];

export default function Header() {
  return (
    <header id="home" className="hero-section section-container">
      <div className="hero-copy reveal">
        <div className="eyebrow">
          <span className="status-dot"></span>
          Available for full-stack work
        </div>

        <h1>
          Software Developer
          <span>crafting standout web experiences.</span>
        </h1>

        <p className="hero-lede">
          I am Shivam Tripathi, a software developer and 2025 CSIT graduate
          building reliable applications with React, TypeScript, Node.js, and
          structured data workflows.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="magnetic-button">
            <i className="ri-layout-masonry-line"></i>
            View Projects
          </a>
          <a href={`${import.meta.env.BASE_URL}Shivam_Tripathi_Resume.pdf`} className="ghost-button" download="Shivam_Tripathi_Resume.pdf">
            <i className="ri-download-cloud-2-line"></i>
            Download CV
          </a>
        </div>

        <div className="hero-stats" aria-label="Portfolio highlights">
          {quickStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual reveal">
        <div className="portrait-frame">
          <img src={headerImg} alt="Shivam Tripathi" />
        </div>
        <div className="floating-note note-top">
          <i className="ri-code-s-slash-line"></i>
          React interfaces
        </div>
        <div className="floating-note note-bottom">
          <i className="ri-server-line"></i>
          Node APIs
        </div>
      </div>
    </header>
  );
}
