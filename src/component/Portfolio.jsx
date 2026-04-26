import p1 from "../assets/portfolio/ecommerce.png";
import p2 from "../assets/portfolio/Book_My_Clone_App.png";
import p3 from "../assets/portfolio/Intrective_commentsection.png";
import p4 from "../assets/portfolio/HR_Management.png";
import p5 from "../assets/portfolio/resturentlisting.png";
import p6 from "../assets/portfolio/Linkkr.png";
import FlipCard from "./FlipCard";

const projects = [
  {
    image: p6,
    github: "https://github.com/Shivam1tripathi/Creator_Dashboard",
    demo: "https://lynkr-whjz.onrender.com/login",
    title: "Linkkr",
    type: "Full Stack",
    description:
      "A social media style creator dashboard with authentication, profile flows, and a production deployment.",
    tags: ["React", "Node", "MongoDB", "Auth"],
  },
  {
    image: p1,
    github: "https://github.com/Shivam1tripathi/Shopit",
    demo: "https://www.linkedin.com/posts/shivam-tripathi12_project-mernstack-reactjs-activity-7204323629931663360--D3a?utm_source=share&utm_medium=member_desktop&rcm=ACoAADiU96IB53hb0XpbrORnbYwplVA2u8O2tp4",
    title: "Shopit Ecommerce",
    type: "Full Stack",
    description:
      "An ecommerce build focused on product discovery, cart interactions, and full-stack shopping flows.",
    tags: ["MERN", "Commerce", "API", "UI"],
  },
  {
    image: p2,
    github: "https://github.com/Shivam1tripathi/book-my-show-clone-app",
    demo: "https://www.linkedin.com/posts/shivam-tripathi12_hi-everyone-i-am-excited-to-share-my-new-activity-7165559443680641025-hBik?utm_source=share&utm_medium=member_desktop&rcm=ACoAADiU96IB53hb0XpbrORnbYwplVA2u8O2tp4",
    title: "Book My Show Clone",
    type: "Full Stack",
    description:
      "A booking-style application with dynamic UI patterns, listing pages, and user journey polish.",
    tags: ["React", "UX", "Routing", "Data"],
  },
  {
    image: p5,
    github: "https://github.com/Shivam1tripathi/Restaurant_listing",
    demo: "https://www.loom.com/share/4540d9e3db7f480dabd191979fa2aed6?sid=2798f650-deb8-4f53-badf-50ecc7e4a5e8",
    title: "Restaurant Listing",
    type: "Full Stack",
    description:
      "A restaurant discovery experience with clean cards, filtering-friendly structure, and listing details.",
    tags: ["Node", "MongoDB", "Listings", "Deploy"],
  },
  {
    image: p3,
    github: "https://github.com/Shivam1tripathi/Commentsection",
    demo: "https://www.loom.com/share/316f3f5679e94886bbfd26f592f34672",
    title: "Interactive Comments",
    type: "Frontend",
    description:
      "A responsive comment interface with nested interactions and careful state handling.",
    tags: ["React", "State", "Responsive"],
  },
  {
    image: p4,
    github: "https://github.com/Shivam1tripathi/HR_MANAGEMENT",
    demo: "https://www.loom.com/share/4b56f13ee9124895ba24b02633020b9a?sid=e2e91962-1268-458d-80fd-7603bf5f39d0",
    title: "HR Management",
    type: "Frontend",
    description:
      "A dashboard-style HR interface designed for scanning, navigation, and repeated operational use.",
    tags: ["Dashboard", "React", "Admin UI"],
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
