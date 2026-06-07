import { Plus, Rocket } from "lucide-react";
import Link from "next/link";
import { ProjectsExplorer } from "./projects-explorer";

export function ProjectsSection() {
  return (
    <section
      id="projetos"
      className="scroll-mt-20 border-y border-slate-200 bg-white/60 py-12 dark:border-white/10 dark:bg-white/[0.02] sm:py-16"
    >
      <div className="container-page">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <Rocket className="h-3.5 w-3.5" />
              Vitrine
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Projetos da comunidade
            </h2>
            <p className="mt-2 max-w-xl text-slate-500 dark:text-slate-400">
              Construído por devs, pra devs. Publique o seu, descubra o que a
              galera anda criando e inspire-se pra começar o próximo.
            </p>
          </div>
          <Link href="/projetos#publicar" className="btn-primary">
            <Plus className="h-4 w-4" />
            Publicar projeto
          </Link>
        </div>

        <ProjectsExplorer limit={6} />

        <div className="mt-8 text-center">
          <Link
            href="/projetos"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            Explorar todos os projetos →
          </Link>
        </div>
      </div>
    </section>
  );
}
