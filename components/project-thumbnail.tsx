import type { ProjectMockup } from "@/lib/data";

/**
 * "Screenshot" gerado por CSS — um mockup estilizado (janela de navegador,
 * tela de celular, terminal ou editor) usado como capa do projeto.
 * Não depende de imagens externas.
 */
export function ProjectThumbnail({
  variant,
  gradient,
}: {
  variant: ProjectMockup;
  gradient: string;
}) {
  return (
    <div
      className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} p-5`}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden
      />
      <div className="relative w-full">
        {variant === "browser" && <BrowserMockup gradient={gradient} />}
        {variant === "mobile" && <MobileMockup gradient={gradient} />}
        {variant === "terminal" && <TerminalMockup />}
        {variant === "editor" && <EditorMockup gradient={gradient} />}
      </div>
    </div>
  );
}

function WindowDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
    </div>
  );
}

function BrowserMockup({ gradient }: { gradient: string }) {
  return (
    <div className="mx-auto w-full max-w-[15rem] overflow-hidden rounded-lg bg-white shadow-2xl ring-1 ring-black/5 dark:bg-slate-900">
      <div className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-1.5 dark:border-white/10">
        <WindowDots />
        <span className="ml-1 h-2 flex-1 rounded-full bg-slate-100 dark:bg-white/10" />
      </div>
      <div className="flex gap-2 p-2.5">
        <div className="flex w-1/3 flex-col gap-1.5">
          <span className={`h-2 w-full rounded bg-gradient-to-r ${gradient}`} />
          <span className="h-2 w-4/5 rounded bg-slate-100 dark:bg-white/10" />
          <span className="h-2 w-full rounded bg-slate-100 dark:bg-white/10" />
          <span className="h-2 w-3/5 rounded bg-slate-100 dark:bg-white/10" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="grid grid-cols-3 gap-1.5">
            <span className={`h-6 rounded bg-gradient-to-br ${gradient}`} />
            <span className="h-6 rounded bg-slate-100 dark:bg-white/10" />
            <span className="h-6 rounded bg-slate-100 dark:bg-white/10" />
          </div>
          <div className="flex h-10 items-end gap-1 rounded bg-slate-50 p-1 dark:bg-white/5">
            {[40, 70, 50, 90, 60, 80].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm bg-gradient-to-t ${gradient}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMockup({ gradient }: { gradient: string }) {
  return (
    <div className="mx-auto h-[9rem] w-[5rem] overflow-hidden rounded-[1.1rem] border-[3px] border-slate-900 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
      <div className="relative flex h-3.5 items-center justify-center bg-slate-900 dark:bg-slate-700">
        <span className="h-1 w-6 rounded-full bg-slate-700 dark:bg-slate-500" />
      </div>
      <div className={`h-10 bg-gradient-to-br ${gradient} p-2`}>
        <span className="block h-2 w-1/2 rounded-full bg-white/80" />
        <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-white/50" />
      </div>
      <div className="space-y-1.5 p-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 rounded-md bg-slate-50 p-1 dark:bg-white/5"
          >
            <span className={`h-4 w-4 shrink-0 rounded-full bg-gradient-to-br ${gradient}`} />
            <span className="flex-1 space-y-1">
              <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10" />
              <span className="block h-1.5 w-3/5 rounded-full bg-slate-200 dark:bg-white/10" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TerminalMockup() {
  return (
    <div className="mx-auto w-full max-w-[15rem] overflow-hidden rounded-lg bg-slate-900 shadow-2xl ring-1 ring-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-2.5 py-1.5">
        <WindowDots />
        <span className="ml-1 text-[8px] font-mono text-slate-500">~/projeto</span>
      </div>
      <div className="space-y-1.5 p-3 font-mono text-[8px] leading-none">
        <p className="flex items-center gap-1">
          <span className="text-emerald-400">$</span>
          <span className="text-slate-300">npm run deploy</span>
        </p>
        <p className="text-sky-400">→ building bundle…</p>
        <p className="text-slate-500">✓ compiled 142 modules</p>
        <p className="text-emerald-400">✓ deploy concluído 🚀</p>
        <p className="flex items-center gap-1">
          <span className="text-emerald-400">$</span>
          <span className="inline-block h-2 w-1.5 animate-pulse bg-slate-300" />
        </p>
      </div>
    </div>
  );
}

function EditorMockup({ gradient }: { gradient: string }) {
  const lines = [
    { indent: 0, w: "55%", accent: true },
    { indent: 1, w: "75%" },
    { indent: 2, w: "60%" },
    { indent: 2, w: "45%", accent: true },
    { indent: 1, w: "35%" },
    { indent: 0, w: "25%" },
  ];
  return (
    <div className="mx-auto w-full max-w-[15rem] overflow-hidden rounded-lg bg-slate-900 shadow-2xl ring-1 ring-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-2.5 py-1.5">
        <WindowDots />
        <span className="ml-1 rounded bg-white/5 px-1.5 py-0.5 text-[8px] font-mono text-slate-400">
          index.ts
        </span>
      </div>
      <div className="flex p-2.5">
        <div className="mr-2 flex flex-col gap-1.5 text-right text-[7px] font-mono text-slate-600">
          {lines.map((_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          {lines.map((l, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full ${
                l.accent
                  ? `bg-gradient-to-r ${gradient}`
                  : "bg-white/15"
              }`}
              style={{ width: l.w, marginLeft: `${l.indent * 12}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
