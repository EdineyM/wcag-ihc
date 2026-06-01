"use client";

import { useState } from "react";
import { contrastRatio } from "@/lib/contrast";

const presets: { name: string; fg: string; bg: string }[] = [
  { name: "Cinza claro (reprova)", fg: "#9CA3AF", bg: "#FFFFFF" },
  { name: "Texto padrão (AAA)", fg: "#0A0A0A", bg: "#FFFFFF" },
  { name: "Preto sobre amarelo", fg: "#0A0A0A", bg: "#FFD400" },
  { name: "Amarelo sobre branco (reprova)", fg: "#FFD400", bg: "#FFFFFF" },
];

export default function ContrastChecker() {
  const [fg, setFg] = useState("#9CA3AF");
  const [bg, setBg] = useState("#FFFFFF");

  const ratio = contrastRatio(fg, bg);
  const r = ratio ?? 0;
  const ratioLabel = ratio ? `${ratio.toFixed(2)}:1` : "cor inválida";

  const checks = [
    { label: "Texto normal — AA (≥ 4,5:1)", ok: r >= 4.5 },
    { label: "Texto normal — AAA (≥ 7:1)", ok: r >= 7 },
    { label: "Texto grande — AA (≥ 3:1)", ok: r >= 3 },
    { label: "Texto grande — AAA (≥ 4,5:1)", ok: r >= 4.5 },
  ];

  const valid = ratio !== null;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Controles */}
      <div>
        <div className="flex flex-wrap gap-6">
          <ColorField id="fg" label="Cor do texto" value={fg} onChange={setFg} />
          <ColorField id="bg" label="Cor do fundo" value={bg} onChange={setBg} />
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-bold uppercase tracking-wide text-muted">
            Exemplos
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setFg(p.fg);
                  setBg(p.bg);
                }}
                className="rounded-full border-2 border-ink px-3 py-1.5 text-sm font-semibold hover:bg-ink hover:text-paper"
              >
                {p.name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Resultado */}
      <div>
        <div
          className="rounded-card border-2 border-ink p-6"
          style={{ background: valid ? bg : "#FFFFFF" }}
        >
          <p
            className="text-2xl font-bold"
            style={{ color: valid ? fg : "#0A0A0A" }}
          >
            Exemplo de texto
          </p>
          <p
            className="mt-1 text-base"
            style={{ color: valid ? fg : "#0A0A0A" }}
          >
            The quick brown fox · 1.4.3 Contraste
          </p>
        </div>

        <p className="mt-4 text-4xl font-extrabold" aria-live="polite">
          {ratioLabel}
        </p>

        <ul className="mt-4 space-y-2">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2 text-base">
              <span
                aria-hidden="true"
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold text-paper ${
                  c.ok ? "bg-success" : "bg-danger"
                }`}
              >
                {c.ok ? "✓" : "✕"}
              </span>
              <span>
                {c.label} —{" "}
                <strong>{c.ok ? "passa" : "reprova"}</strong>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ColorField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-12 cursor-pointer rounded border-2 border-ink"
          aria-label={`${label} (seletor)`}
        />
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-32 rounded border-2 border-ink px-3 py-2 font-mono text-base"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
