import React from "react";

export default function ProjectCard({ project }) {
  return (
    <article className="card-hover rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
      <h3 className="text-lg font-semibold leading-tight">{project.title}</h3>
      <p className="mt-2 text-neutral-300 text-sm leading-relaxed">
        {project.description}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs text-neutral-300">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded-lg border border-neutral-700 px-2 py-1"
          >
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-3">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800"
          >
            GitHub
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-neutral-100 px-3 py-2 text-sm text-neutral-900"
          >
            Live
          </a>
        )}
      </div>
    </article>
  );
}
