import type { Metadata } from "next";
import { ArrowLeft, Rocket } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProjectForm } from "@/components/project-form";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { projects } from "@/lib/data";
import { compactNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Projetos da comunidade — OhMyDoc",
  description:
    "Descubra projetos open-source e pessoais criados por devs da comunidade OhMyDoc. Publique o seu e inspire outras pessoas.",
};

export default function ProjetosPage() {
  const totalStars = projects.reduce((acc, p) => acc + p.stars, 0);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Cabeçalho da página */}
        <section className="relative overflow-hidden border-b border-slate-200 dark:border-white/10">
          <div className="absolute inset-0 bg-grid" aria-hidden />
          <div
            className="absolute -top-24 left-1/3 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
            aria-hidden
          />
          <div className="container-page relative py-12 sm:py-16">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para a home
            </Link>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
                  <Rocket className="h-3.5 w-3.5" />
                  Vitrine da comunidade
                </span>
                <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  Projetos feitos por{" "}
                  <span className="gradient-text">devs como você</span>
                </h1>
                <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-400">
                  Explore o que a comunidade anda construindo, encontre código pra
                  estudar e contribuir, e mostre os seus próprios projetos.
                </p>
              </div>

              <dl className="flex gap-6">
                <Stat label="Projetos" value={projects.length} />
                <Stat label="Stars" value={totalStars} />
              </dl>
            </div>

            <div className="mt-6">
              <a href="#publicar" className="btn-primary">
                <Rocket className="h-4 w-4" />
                Publicar meu projeto
              </a>
            </div>
          </div>
        </section>

        {/* Listagem com filtros */}
        <section className="container-page py-12 sm:py-16">
          <ProjectsExplorer />
        </section>

        {/* Formulário de publicação */}
        <section
          id="publicar"
          className="scroll-mt-20 border-t border-slate-200 bg-white/60 py-12 dark:border-white/10 dark:bg-white/[0.02] sm:py-16"
        >
          <div className="container-page max-w-3xl">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Publique seu projeto
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-slate-500 dark:text-slate-400">
                Preencha os campos abaixo. Leva menos de um minuto e ajuda outras
                pessoas a descobrirem o que você criou.
              </p>
            </div>
            <ProjectForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <dt className="text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
        {compactNumber(value)}
      </dt>
      <dd className="text-sm font-medium text-slate-500">{label}</dd>
    </div>
  );
}
