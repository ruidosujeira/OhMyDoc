import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/data";
import { compactNumber } from "@/lib/format";

export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;
  return (
    <a
      href="#topicos"
      className="card group relative flex flex-col gap-4 overflow-hidden p-5 transition-all hover:-translate-y-1 hover:shadow-glow"
    >
      <div
        className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${category.gradient} opacity-10 blur-2xl transition-opacity group-hover:opacity-25`}
        aria-hidden
      />
      <div className="flex items-start justify-between">
        <span
          className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-white shadow-soft ${category.gradient}`}
        >
          <Icon className="h-6 w-6" strokeWidth={2.2} />
        </span>
        <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-500 dark:text-slate-600" />
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {category.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
          {category.description}
        </p>
      </div>

      <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500 dark:border-white/5">
        <span>
          <strong className="text-slate-700 dark:text-slate-200">
            {compactNumber(category.topics)}
          </strong>{" "}
          tópicos
        </span>
        <span>
          <strong className="text-slate-700 dark:text-slate-200">
            {compactNumber(category.posts)}
          </strong>{" "}
          posts
        </span>
      </div>
    </a>
  );
}
