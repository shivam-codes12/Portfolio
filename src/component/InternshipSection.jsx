import "remixicon/fonts/remixicon.css";

const internships = [
  {
    company: "HealthifyMe",
    role: "Software Developer Intern (Remote)",
    duration: "March 2025 - Present",
    tools: "React.js, TypeScript, Node.js, Express.js, MongoDB",
    highlights: [
      "Developed and integrated a medicine tracking feature for coaches, enabling efficient monitoring and management of clients' medication schedules.",
      "Refactored existing React components to improve code readability, modularity, and maintainability across the codebase.",
      "Migrated multiple frontend components from JavaScript to TypeScript, enhancing type safety and reducing potential runtime errors.",
      "Collaborated with backend APIs to fetch and manage real-time data for user-centric features, improving platform responsiveness and functionality.",
    ],
    project: "Medicine Tracking Feature",
    icon: "ri-heart-pulse-line",
  },
  {
    company: "BadaTalaab Investments Pvt. Ltd.",
    role: "Full Stack Web Developer Intern",
    duration: "Aug 2024 - Feb 2025",
    tools: "React.js, Tailwind CSS, Node.js, Express.js, JWT, Hostinger",
    highlights: [
      "Enhanced UI loading performance by 25% using React.js and Tailwind CSS.",
      "Developed REST APIs handling 5,000+ requests per day with sub-200ms response time.",
      "Implemented JWT authentication and integrated Calendly for seamless scheduling.",
      "Deployed secure applications on Hostinger with HTTPS and SSL.",
    ],
    project: "Badatalaab Website",
    icon: "ri-building-4-line",
  },
  {
    company: "Yahweh Innovation",
    role: "MERN Stack Intern",
    duration: "July 2024 - Sept 2024",
    tools: "React.js, Material UI, Node.js, Express.js, MongoDB, JWT",
    highlights: [
      "Improved backend APIs using Node.js, Express.js, and MongoDB schemas.",
      "Developed dynamic React.js components with Material UI.",
      "Built Liquefy Venture, an ecommerce platform with JWT authentication.",
    ],
    project: "Liquefy Venture",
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
