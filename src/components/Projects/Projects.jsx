import { userData } from "../../constants/userData";
import ProjectCard from "./ProjectCard";
import "./Projects.css";

const Projects = () => (
  <section className="section" id="projects">
    <h2 className="section-title">{userData.projectsData.title}</h2>
    <p className="section-desc">{userData.projectsData.desc}</p>
    <div className="projects">
      {userData.projectsData.projects.map((item) => (
        <ProjectCard key={item.id} item={item} />
      ))}
    </div>
  </section>
);

export default Projects;
