import { Github, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "./logo";

const columns = [
  {
    title: "Comunidade",
    links: ["Categorias", "Projetos", "Discussões", "Membros", "Badges"],
  },
  {
    title: "Recursos",
    links: ["Guia de iniciantes", "Carreira dev", "Eventos", "Newsletter", "Blog"],
  },
  {
    title: "Sobre",
    links: ["Quem somos", "Contato", "Termos de uso", "Privacidade", "Status"],
  },
];

const partners = ["Alura", "FIAP", "Casa do Código", "PM3", "Imersão Dev"];

const socials = [
  { icon: Github, label: "GitHub" },
  { icon: Twitter, label: "Twitter" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#070a14]">
      {/* Ecossistema / parceiros */}
      <div className="border-b border-slate-200 dark:border-white/10">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Parte do ecossistema
          </span>
          {partners.map((p) => (
            <span
              key={p}
              className="text-sm font-bold text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200"
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      <div className="container-page grid grid-cols-2 gap-8 py-12 md:grid-cols-5">
        <div className="col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-slate-500 dark:text-slate-400">
            Comunidade brasileira de programação — conteúdo, discussões e troca
            entre devs.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 dark:border-white/10 dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {col.title}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 dark:border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} OhMyDoc — Comunidade brasileira de programação. Feito com 💜 no Brasil.</p>
          <p>
            Reimaginado com <span className="font-semibold text-slate-500">Next.js</span> +{" "}
            <span className="font-semibold text-slate-500">React</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
