
export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  demo: string;
  github: string;
  image?: string | null;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-media">
        <div className="media-placeholder">
          {project.image ? (
            <img src={project.image} alt={project.title} />
          ) : (
            <span>{project.title.split(" ")[0]}</span>
          )}
        </div>
      </div>
      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-meta">
          <div className="tech-list">{project.tech.join(" • ")}</div>
          <div className="project-links">
            <a
              className="text-link"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Live
            </a>
            <a
              className="text-link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              Code
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
