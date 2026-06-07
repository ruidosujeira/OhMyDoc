"use client";

import { Clock, Flame, PlusCircle } from "lucide-react";
import { useState } from "react";
import { latestTopics, popularTopics } from "@/lib/data";
import { TopicRow } from "./topic-row";

const tabs = [
  { id: "recentes", label: "Recentes", icon: Clock, data: latestTopics },
  { id: "populares", label: "Mais acessados", icon: Flame, data: popularTopics },
] as const;

export function TopicsSection() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("recentes");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div id="topicos" className="scroll-mt-20">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-brand-600 text-white shadow-soft"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <a href="#" className="btn-primary">
          <PlusCircle className="h-4 w-4" />
          Novo tópico
        </a>
      </div>

      <div className="card divide-y divide-slate-100 overflow-hidden dark:divide-white/5">
        {current.data.map((topic) => (
          <TopicRow key={topic.id} topic={topic} />
        ))}
        <a
          href="#"
          className="block px-4 py-3.5 text-center text-sm font-semibold text-brand-600 transition-colors hover:bg-slate-50 dark:text-brand-400 dark:hover:bg-white/[0.03]"
        >
          Carregar mais tópicos
        </a>
      </div>
    </div>
  );
}
