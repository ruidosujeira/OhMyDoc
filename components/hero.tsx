import { ArrowRight, Search, Sparkles, TrendingUp } from "lucide-react";
import { communityStats, trendingTags } from "@/lib/data";
import { compactNumber } from "@/lib/format";

const stats = [
  { label: "Membros", value: communityStats.members },
  { label: "Tópicos", value: communityStats.topics },
  { label: "Respostas", value: communityStats.posts },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <div
        className="absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl dark:bg-brand-500/25"
        aria-hidden
      />
      <div
        className="absolute right-1/4 top-20 h-56 w-56 rounded-full bg-coffee-500/15 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            Comunidade brasileira de programação
          </span>

          <h1 className="mt-6 animate-fade-up text-4xl font-black leading-[1.05] tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Onde o Brasil que programa{" "}
            <span className="gradient-text">tira dúvidas e evolui</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg text-slate-600 dark:text-slate-400">
            Conteúdo, discussões e troca entre devs sobre Java, front-end,
            mobile, banco de dados, carreira e muito mais. Junte-se a centenas de
            milhares de programadores.
          </p>

          <form
            className="mx-auto mt-8 flex max-w-xl animate-fade-up items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft dark:border-white/10 dark:bg-white/5"
            action="#topicos"
          >
            <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="search"
              placeholder="Como faço para…?"
              className="min-w-0 flex-1 bg-transparent px-1 py-1.5 text-sm outline-none placeholder:text-slate-400 dark:text-slate-200"
            />
            <button type="submit" className="btn-primary shrink-0">
              Perguntar
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex animate-fade-up flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
              <TrendingUp className="h-3.5 w-3.5" /> Em alta:
            </span>
            {trendingTags.slice(0, 5).map((tag) => (
              <a key={tag.name} href="#topicos" className="chip">
                #{tag.name}
              </a>
            ))}
          </div>
        </div>

        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4 sm:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="text-3xl font-black text-slate-900 sm:text-4xl dark:text-white">
                {compactNumber(s.value)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-500">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
