import "remixicon/fonts/remixicon.css";

const internships = [
  {
    company: "HealthifyMe",
    role: "Software Developer Intern · Bengaluru",
    duration: "Feb 2026 - Aug 2026",
    tools: "React.js, TypeScript, Node.js, REST APIs",
    highlights: [
      "Engineered medicine tracking and safety incident reporting features with structured data capture, automated validation, and status management.",
      "Implemented reporting workflows and validation checks to improve data quality, submission accuracy, and operational follow-up.",
      "Integrated frontend applications with backend REST APIs to support reliable feature workflows.",
      "Migrated 20+ JavaScript components to TypeScript and refactored reusable React components for maintainability, performance, and type safety.",
    ],
    project: "Medicine Tracking & Safety Incident Reporting",
    icon: "ri-heart-pulse-line",
  },
  {
    company: "B.T. Investments Pvt. Ltd.",
    role: "Full-Stack Developer Intern",
    duration: "Aug 2024 - Feb 2025",
    tools: "React.js, Node.js, Express.js, MongoDB, SSL, Hostinger",
    highlights: [
      "Built and maintained full-stack web applications for business-critical workflows.",
      "Developed REST APIs, CRUD operations, database queries, and authentication workflows.",
      "Implemented database integration for reliable data storage, retrieval, and processing.",
      "Deployed and maintained production applications with secure SSL configuration and cloud hosting workflows.",
    ],
    project: "Business Web Applications",
    icon: "ri-building-4-line",
  },
  {
    company: "Yahweh Innovations",
    role: "MERN Stack Intern",
    duration: "Jul 2024 - Sep 2024",
    tools: "React.js, Node.js, MongoDB, REST APIs",
    highlights: [
      "Developed responsive applications with structured data workflows across multiple modules.",
      "Integrated REST APIs and CRUD operations to create, process, validate, retrieve, and update application records.",
      "Collaborated with developers and designers in an Agile environment to deliver production-ready features.",
    ],
    project: "Full-Stack Application Modules",
    icon: "ri-store-3-line",
  },
];

const InternshipSection = () => {
  return (
    <section id="experience" className="section-container experience-section">
      <div className="section-heading reveal">
        <span className="section-kicker">Experience</span>
        <h2 className="section-title">Hands-on work across real product teams.</h2>
        <p className="section-copy">
          Internship experience where I shipped UI improvements, backend APIs,
          authentication flows, and deployment-ready features.
        </p>
      </div>

      <div className="timeline">
        {internships.map((intern) => (
          <article className="experience-card reveal" key={intern.company}>
            <div className="experience-icon">
              <i className={intern.icon}></i>
            </div>
            <div className="experience-content">
              <span>{intern.duration}</span>
              <h3>{intern.company}</h3>
              <p className="role">{intern.role}</p>
              <p className="tools-line">
                <i className="ri-tools-line"></i>
                Tools Used: {intern.tools}
              </p>
              <ul>
                {intern.highlights.map((point) => (
                  <li key={point}>
                    <i className="ri-check-line"></i>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="project-line">
                <i className="ri-rocket-line"></i>
                Project: {intern.project}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default InternshipSection;
