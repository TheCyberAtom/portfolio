import Icon from "../Icon";

const ProjectCard = ({ item }) => (
  <article className="project">
    <div className="project-image">
      <img src={item.image} alt={`${item.name} home page on a laptop`} width="2000" height="1333" loading="lazy" />
    </div>
    <div className="project-details">
      <h3>{item.name}</h3>
      <p className="project-description">{item.description}</p>
      <p className="project-stack">{item.techStack.join(", ")}</p>
      <div className="project-links">
        <a
          href={item.website}
          className="primary-button"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View site: ${item.name}`}
        >
          View site <Icon name="external" />
        </a>
        <a
          href={item.github}
          className="secondary-button"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View code: ${item.name}`}
        >
          View code <Icon name="github" />
        </a>
      </div>
    </div>
  </article>
);

export default ProjectCard;
