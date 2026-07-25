import { Link } from "react-router-dom";
import type { Project } from "../../data/types";
import ImagePlaceholder from "../imageplaceholder/imageplaceholder";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  linkTo?: string;
}

export default function ProjectCard({ project, linkTo }: ProjectCardProps) {
  const content = (
    <>
      <ImagePlaceholder label={project.imgPlaceholder} image={project.image} />
      <div className={styles.body}>
        <div className={styles.title}>{project.title}</div>
        <div className={styles.desc}>{project.desc}</div>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className={styles.card}>
        {content}
      </Link>
    );
  }

  return <div className={styles.card}>{content}</div>;
}
