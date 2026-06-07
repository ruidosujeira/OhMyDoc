import { GitFork, Star } from "lucide-react";
import type { Project } from "@/lib/data";
import { compactNumber } from "@/lib/format";
import { Avatar } from "./avatar";
import { ProjectThumbnail } from "./project-thumbnail";

export function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <a
      href="#"
      className="card group flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow"
    >
      {/* "Screenshot" / capa */}
      <div className="relative">
        <ProjectThumbnail variant={project.mockup} gradient={project.gradient} />
        <span className="absolute right-3 top-3 rounded-full bg-black/30 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
          {project.type}
        </span>
        {project.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-slate-900">
            ★ Destaque
          </span>
        )}
        {/* Ícone-logo do projeto sobreposto */}
        <span
          className={`absolute -bottom-5 left-5 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg ring-4 ring-white dark:ring-[#0a0d1a] ${project.gradient}`}
        >
          <Icon className="h-5 w-5" strokeWidth={2.2} />
        </span>
      </div>

      {/* Corpo */}
      <div className="flex flex-1 flex-col gap-3 p-5 pt-7">
        <div>
          <h3 className="text-base font-bold text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
            {project.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/5">
          <div className="flex items-center gap-2">
            <Avatar name={project.author} gradient={project.avatarColor} size="sm" />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              @{project.author}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" /> {compactNumber(project.stars)}
            </span>
            <span className="inline-flex items-center gap-1">
              <GitFork className="h-3.5 w-3.5" /> {compactNumber(project.forks)}
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
