import "remixicon/fonts/remixicon.css";

const socials = [
  {
    label: "GitHub",
    icon: "ri-github-line",
    href: "https://github.com/Shivam1tripathi",
  },
  {
    label: "LinkedIn",
    icon: "ri-linkedin-fill",
    href: "https://www.linkedin.com/in/shivam-tripathi12",
  },
];

export default function Contact() {
  return (
    <section id="connect" className="section-container connect-section reveal">
      <div>
        <span className="section-kicker">Connect</span>
        <h2>Let us build something sharp.</h2>
        <p>
          Follow my work, explore code, or reach out for collaboration and
          development opportunities.
        </p>
      </div>

      <div className="social-links">
        {socials.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
