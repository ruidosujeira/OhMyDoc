import { Award, Hash, Radio, Users } from "lucide-react";
import { communityStats, topContributors, trendingTags } from "@/lib/data";
import { compactNumber } from "@/lib/format";
import { Avatar } from "./avatar";

export function Sidebar() {
  return (
    <aside className="flex flex-col gap-6">
      {/* Membros online */}
      <div className="card p-5">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Radio className="h-4 w-4 text-emerald-500" />
            Comunidade ao vivo
          </h3>
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            online
          </span>
        </div>
        <p className="mt-3 text-3xl font-black text-slate-900 dark:text-white">
          {compactNumber(communityStats.online)}
        </p>
        <p className="text-xs text-slate-500">desenvolvedores conectados agora</p>
      </div>

      {/* Top contribuidores */}
      <div id="comunidade" className="card scroll-mt-20 p-5">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Award className="h-4 w-4 text-amber-500" />
          Top contribuidores
        </h3>
        <ul className="mt-4 flex flex-col gap-3">
          {topContributors.map((c, i) => (
            <li key={c.handle} className="flex items-center gap-3">
              <span className="w-4 text-center text-sm font-black text-slate-300 dark:text-slate-600">
                {i + 1}
              </span>
              <Avatar name={c.name} gradient={c.avatarColor} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {c.name}
                </p>
                <p className="truncate text-xs text-slate-400">
                  {compactNumber(c.answers)} respostas
                </p>
              </div>
              <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                {compactNumber(c.points)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags em alta */}
      <div className="card p-5">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Hash className="h-4 w-4 text-brand-500" />
          Tags populares
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {trendingTags.map((tag) => (
            <a key={tag.name} href="#" className="chip">
              {tag.name}
              <span className="text-slate-400">{compactNumber(tag.count)}</span>
            </a>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="card relative overflow-hidden bg-gradient-to-br from-brand-600 to-coffee-500 p-5 text-white">
        <Users className="absolute -bottom-4 -right-4 h-24 w-24 text-white/10" />
        <h3 className="text-base font-bold">Faça parte da comunidade</h3>
        <p className="mt-1 text-sm text-white/80">
          Crie sua conta grátis, salve tópicos e ganhe reputação ajudando outros
          devs.
        </p>
        <a
          href="#"
          className="mt-4 inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-bold text-brand-700 transition-transform hover:scale-[1.02] active:scale-95"
        >
          Criar conta grátis
        </a>
      </div>
    </aside>
  );
}
