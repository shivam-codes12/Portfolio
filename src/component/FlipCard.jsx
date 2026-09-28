export default function FlipCard({
  image,
  icon,
  github,
  demo,
  title,
  type,
  description,
  tags = [],
}) {
  return (
    <article className="project-card reveal">
      <a href={demo || github} target="_blank" rel="noopener noreferrer" className="project-media" aria-label={`Explore ${title}`}>
        {image ? (
          <img src={image} alt={`${title} project preview`} loading="lazy" />
        ) : (
          <div className="project-cover" aria-hidden="true">
            <i className={icon}></i>
            <strong>{title}</strong>
          </div>
        )}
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
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer">
            <i className="ri-external-link-line"></i>
            Demo
          </a>}
        </div>
      </div>
    </article>
  );
}
