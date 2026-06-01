import { ReactNode } from "react";

/** Seção da página, com chip de categoria e título — semântica <section> + heading. */
export function Section({
  id,
  num,
  kicker,
  title,
  intro,
  children,
}: {
  id: string;
  num?: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-24 border-t-2 border-line py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-5xl px-6">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-paper">
          {num ? <span className="text-accent">{num}</span> : null}
          {kicker}
        </p>
        <h2
          id={`${id}-h`}
          className="text-3xl font-extrabold tracking-tight md:text-5xl"
        >
          {title}
        </h2>
        {intro ? (
          <div className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            {intro}
          </div>
        ) : null}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

/** Cartão de demonstração com borda forte. */
export function DemoCard({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-card border-[3px] border-ink bg-surface p-6 md:p-8">
      <h3 className="text-xl font-bold md:text-2xl">{title}</h3>
      {hint ? <p className="mt-1 text-base text-muted">{hint}</p> : null}
      <div className="mt-6">{children}</div>
    </div>
  );
}

/** Bloco de código com tarja de status opcional (erro/certo) — nunca só pela cor. */
export function CodeBlock({
  tone = "neutral",
  label,
  children,
}: {
  tone?: "wrong" | "right" | "neutral";
  label?: string;
  children: ReactNode;
}) {
  const bar =
    tone === "wrong" ? "bg-danger" : tone === "right" ? "bg-success" : "bg-ink";
  const tag =
    tone === "wrong" ? "✕  ERRADO" : tone === "right" ? "✓  CERTO" : label;
  return (
    <div className="overflow-hidden rounded-card border-2 border-ink">
      {tone !== "neutral" || label ? (
        <div
          className={`px-4 py-2 text-sm font-bold uppercase tracking-wide text-paper ${bar}`}
        >
          {tag}
        </div>
      ) : null}
      <pre className="overflow-x-auto bg-codebg p-4 text-sm leading-relaxed text-paper md:text-base">
        <code>{children}</code>
      </pre>
    </div>
  );
}

/** Selo de aprovado/reprovado — comunica por cor + ícone + texto (critério 1.4.1). */
export function Verdict({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold text-paper ${
        ok ? "bg-success" : "bg-danger"
      }`}
    >
      <span aria-hidden="true">{ok ? "✓" : "✕"}</span>
      {children}
    </span>
  );
}

/** Tecla estilizada para instruções (Tab, Enter...). */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-sm font-semibold">
      {children}
    </kbd>
  );
}
