import Image from "next/image";
import type { Project } from "../data/projects";

// Одна карточка работы. Всё берёт из props: данные приходят снаружи.
// Классы по БЭМ; стили лежат в components/projects.css.
export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, role, stack, url, image, mobileImage } = project;

  return (
    <a
      className="project-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="project-card__frame">
        <Image
          className="project-card__shot"
          src={image}
          alt={`Скриншот сайта: ${title}`}
          fill
          sizes="(min-width: 800px) 540px, 100vw"
        />
        {mobileImage && (
          <div className="project-card__phone">
            <Image
              className="project-card__phone-shot"
              src={mobileImage}
              alt=""
              fill
              sizes="120px"
            />
          </div>
        )}
      </div>

      <h3 className="project-card__name">{title}</h3>
      <p className="project-card__description">{description}</p>
      <p className="project-card__meta">{role}</p>
      <p className="project-card__meta">{stack.join(", ")}</p>
      <span className="project-card__sr-only">(откроется в новой вкладке)</span>
    </a>
  );
}