"use client"; // нужен, потому что здесь есть состояние (useState) и клик

import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import "./projects.css";

const INITIAL_COUNT = 6;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const hiddenCount = projects.length - INITIAL_COUNT;

  return (
    <section
      id="projects"
      className="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects__inner">
        <h2 id="projects-title" className="projects__title">
          Работы
        </h2>
        <p className="projects__lead">
          Лендинги и сайты, которые я сверстала по макетам Figma. Нажмите на
          карточку, чтобы открыть сайт.
        </p>

        <ul className="projects__grid">
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        {!showAll && hiddenCount > 0 && (
          <button
            type="button"
            className="projects__more"
            onClick={() => setShowAll(true)}
          >
            Показать ещё работы ({hiddenCount})
          </button>
        )}
      </div>
    </section>
  );
}