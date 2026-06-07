import { Code2 } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-coffee-500 text-white shadow-glow transition-transform group-hover:scale-105">
        <Code2 className="h-5 w-5" strokeWidth={2.5} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
          OhMyDoc
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
          comunidade dev
        </span>
      </span>
    </Link>
  );
}
