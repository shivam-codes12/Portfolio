const techCategories = [
  {
    category: "Frontend",
    icon: "ri-window-line",
    summary: "Polished interfaces with reusable component systems.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: "ri-terminal-box-line",
    summary: "APIs, server logic, authentication, and integrations.",
    items: ["Node.js", "Express.js", "REST API", "JWT", "Bcrypt"],
  },
  {
    category: "Database & Tools",
    icon: "ri-database-2-line",
    summary: "Data modeling, testing, documentation, and shipping workflows.",
    items: ["MongoDB", "MySQL", "SQL", "Data Modeling", "Data Validation", "Postman", "GitHub", "Hostinger"],
  },
  {
    category: "Computer Science",
    icon: "ri-brain-line",
    summary: "Problem solving habits that keep applications maintainable.",
    items: [
      "Java",
      "DSA",
      "OOP",
      "Problem Solving",
      "Clean Code",
      "Agile",
      "SDLC",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="techstack" className="section-container tech-section">
      <div className="section-heading reveal">
        <span className="section-kicker">Skills</span>
        <h2 className="section-title">A stack built for practical product work.</h2>
        <p className="section-copy">
          From frontend interactions to backend structure, these are the tools I
          use to build secure, scalable, and engaging web applications.
        </p>
      </div>

      <div className="tech-grid">
        {techCategories.map((group) => (
          <article className="tech-card reveal" key={group.category}>
            <div className="tech-card-head">
              <span>
                <i className={group.icon}></i>
              </span>
              <div>
                <h3>{group.category}</h3>
                <p>{group.summary}</p>
              </div>
            </div>
            <div className="skill-list">
              {group.items.map((tech) => (
                <span className="skill-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
