export default function FlipCard({
  image,
  github,
  demo,
  title,
  type,
  description,
  tags = [],
}) {
  return (
    <article className="project-card reveal">
      <a href={demo} target="_blank" rel="noopener noreferrer" className="project-media">
        <img src={image} alt={`${title} project preview`} />
        <span className="project-type">{type}</span>
      </a>

      <div className="project-body">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>

        <div className="project-tags" aria-label={`${title} technology tags`}>
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-actions">
          <a href={github} target="_blank" rel="noopener noreferrer">
            <i className="ri-github-line"></i>
            Code
          </a>
          <a href={demo} target="_blank" rel="noopener noreferrer">
            <i className="ri-external-link-line"></i>
            Demo
          </a>
        </div>
      </div>
    </article>
  );
}
