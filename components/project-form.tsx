"use client";

import { CheckCircle2, Link2, PartyPopper, Send } from "lucide-react";
import { useState } from "react";
import { projectTypes } from "@/lib/data";

type FormState = {
  name: string;
  description: string;
  repo: string;
  type: string;
  stack: string;
};

const empty: FormState = {
  name: "",
  description: "",
  repo: "",
  type: projectTypes[0],
  stack: "",
};

export function ProjectForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Dê um nome ao projeto.";
    if (form.description.trim().length < 15)
      next.description = "Conte um pouco mais (mín. 15 caracteres).";
    if (!form.stack.trim()) next.stack = "Liste ao menos uma tecnologia.";
    if (form.repo && !/^https?:\/\/.+\..+/.test(form.repo.trim()))
      next.repo = "Informe uma URL válida (https://…).";

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setSubmitted(form);
  }

  if (submitted) {
    const stack = submitted.stack
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return (
      <div className="card p-6 text-center sm:p-8">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-glow">
          <PartyPopper className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-xl font-black text-slate-900 dark:text-white">
          Projeto enviado! 🎉
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
          <strong className="text-slate-700 dark:text-slate-200">
            {submitted.name}
          </strong>{" "}
          entrou na fila de moderação. Assim que aprovado, aparece na vitrine da
          comunidade. (Demo — nada é enviado para um servidor.)
        </p>
        <div className="mx-auto mt-4 flex flex-wrap justify-center gap-1.5">
          <span className="chip">{submitted.type}</span>
          {stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(empty);
            setSubmitted(null);
          }}
          className="btn-ghost mx-auto mt-6"
        >
          Publicar outro projeto
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome do projeto" error={errors.name} className="sm:col-span-2">
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Ex.: DevMenu"
            className={inputCls(!!errors.name)}
          />
        </Field>

        <Field
          label="Descrição"
          error={errors.description}
          hint={`${form.description.length}/140`}
          className="sm:col-span-2"
        >
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value.slice(0, 140))}
            rows={3}
            placeholder="O que seu projeto faz, em uma ou duas frases."
            className={`${inputCls(!!errors.description)} resize-none`}
          />
        </Field>

        <Field label="Tipo">
          <select
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
            className={inputCls(false)}
          >
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Stack / tecnologias" error={errors.stack} hint="separe por vírgula">
          <input
            value={form.stack}
            onChange={(e) => update("stack", e.target.value)}
            placeholder="Next.js, Prisma, PostgreSQL"
            className={inputCls(!!errors.stack)}
          />
        </Field>

        <Field
          label="Link / repositório"
          error={errors.repo}
          hint="opcional"
          className="sm:col-span-2"
        >
          <div className="relative">
            <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={form.repo}
              onChange={(e) => update("repo", e.target.value)}
              placeholder="https://github.com/voce/seu-projeto"
              className={`${inputCls(!!errors.repo)} pl-9`}
            />
          </div>
        </Field>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          Seu projeto fica visível para toda a comunidade.
        </p>
        <button type="submit" className="btn-primary">
          <Send className="h-4 w-4" />
          Publicar projeto
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  error,
  className = "",
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {label}
        </span>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-rose-500">{error}</span>}
    </label>
  );
}

function inputCls(hasError: boolean) {
  return `w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-white/5 dark:text-slate-200 dark:focus:bg-white/10 ${
    hasError
      ? "border-rose-400 focus:ring-rose-500/20"
      : "border-slate-200 focus:border-brand-400 focus:ring-brand-500/20 dark:border-white/10"
  }`;
}
