import PageHeader from "../../components/pageheader/pageheader";
import ProjectCard from "../../components/projectcard/projectcard";
import { projects } from "../../data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <div className="page-wide">
      <PageHeader kicker="projects">Things I've built for fun (and not)</PageHeader>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
