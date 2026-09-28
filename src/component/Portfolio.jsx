import p1 from "../assets/portfolio/ecommerce.png";
import p5 from "../assets/portfolio/resturentlisting.png";
import p6 from "../assets/portfolio/Linkkr.png";
import FlipCard from "./FlipCard";

const projects = [
  {
    icon: "ri-question-answer-line",
    github: "https://github.com/Shivam1tripathi/QuizForge-MCQ",
    demo: "https://quizforge-mcq.vercel.app/",
    title: "QuizForge",
    type: "Full Stack",
    description: "A topic-based MCQ platform with instant scoring, answer review, attempt analytics, and an admin content manager for topics and questions.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    icon: "ri-user-smile-line",
    github: "https://github.com/Shivam1tripathi/FacePlay",
    demo: "https://face-play-client.vercel.app",
    title: "FacePilot",
    type: "Computer Vision",
    description: "A webcam-based face-control prototype with facial landmark tracking, calibration, and live controls that map smiles, mouth opening, and head movement to game actions.",
    tags: ["React", "face-api.js", "Node.js", "Express"],
  },
  {
    image: p6,
    github: "https://github.com/Shivam1tripathi/Creator_Dashboard",
    demo: "https://lynkr-whjz.onrender.com/login",
    title: "Lynkr",
    type: "Full Stack",
    description: "A creator management platform with secure authentication, role-based access, credit points, and activity analytics backed by MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
  },
  {
    image: p1,
    github: "https://github.com/Shivam1tripathi/Shopit",
    demo: "https://shopit-flame.vercel.app",
    title: "Shopit Ecommerce",
    type: "Full Stack",
    description: "An ecommerce build focused on product discovery, cart interactions, and full-stack shopping flows.",
    tags: ["MERN", "Commerce", "API", "UI"],
  },
  {
    image: p5,
    github: "https://github.com/Shivam1tripathi/Restaurant_listing",
    demo: "https://www.loom.com/share/4540d9e3db7f480dabd191979fa2aed6",
    title: "Restaurant Listing",
    type: "Full Stack",
    description: "A restaurant discovery experience with clean cards, filtering-friendly structure, and listing details.",
    tags: ["Node.js", "MongoDB", "Listings"],
  },
];

export default function Portfolio() {
  return (
    <section id="projects" className="section-container portfolio-section">
      <div className="section-heading reveal">
        <span className="section-kicker">Selected Work</span>
        <h2 className="section-title">Projects with product thinking baked in.</h2>
        <p className="section-copy">
          A focused look at applications I have built across full-stack product
          flows, dashboards, ecommerce, and interactive frontend experiences.
        </p>
      </div>

      <div className="portfolio-grid">
        {projects.map((project) => (
          <FlipCard key={project.title} {...project} />
        ))}
      </div>

      <div className="more-projects reveal">
        <a
          href="https://github.com/Shivam1tripathi"
          target="_blank"
          rel="noopener noreferrer"
          className="ghost-button"
        >
          <i className="ri-github-line"></i>
          Explore GitHub
        </a>
      </div>
    </section>
  );
}
