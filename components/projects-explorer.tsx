"use client";

import { Flame, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "@/lib/data";
import { ProjectCard } from "./project-card";

type Sort = "alta" | "recentes";

export function ProjectsExplorer({ limit }: { limit?: number }) {
  const [type, setType] = useState<string>("Todos");
  const [sort, setSort] = useState<Sort>("alta");

  const types = useMemo(
    () => ["Todos", ...Array.from(new Set(projects.map((p) => p.type)))],
    [projects],
  );

  const visible = useMemo(() => {
    let list = projects.filter((p) => type === "Todos" || p.type === type);
    list = [...list].sort((a, b) =>
      sort === "alta" ? b.stars - a.stars : b.id - a.id,
    );
    return limit ? list.slice(0, limit) : list;
  }, [projects, type, sort, limit]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {/* Filtro por tipo */}
        <div className="flex flex-wrap gap-2">
          {types.map((t) => {
            const isActive = t === type;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-brand-600 text-white shadow-soft"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Ordenação */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setSort("alta")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
              sort === "alta"
                ? "bg-brand-600 text-white shadow-soft"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Flame className="h-4 w-4" /> Em alta
          </button>
          <button
            type="button"
            onClick={() => setSort("recentes")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
              sort === "recentes"
                ? "bg-brand-600 text-white shadow-soft"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Sparkles className="h-4 w-4" /> Recentes
          </button>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-sm text-slate-500 dark:border-white/10">
          Nenhum projeto nessa categoria ainda. Que tal{" "}
          <a href="#publicar" className="font-semibold text-brand-600">
            publicar o primeiro
          </a>
          ?
        </p>
      )}
    </div>
  );
}
