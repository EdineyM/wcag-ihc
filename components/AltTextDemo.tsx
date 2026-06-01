"use client";

import { useState } from "react";
import { CodeBlock } from "./ui";

type Mode = "none" | "bad" | "good";

const CODE: Record<Mode, string> = {
  none: '<img src="grafico.png">',
  bad: '<img src="grafico.png" alt="imagem">',
  good: '<img src="grafico.png"\n     alt="Vendas cresceram 20%\n          de 2024 para 2025">',
};

// O que um leitor de tela (ex.: NVDA) anunciaria em cada caso.
const ANNOUNCE: Record<Mode, string> = {
  none: "grafico.png, imagem",
  bad: "imagem, imagem",
  good: "Vendas cresceram 20% de 2024 para 2025, imagem",
};

const LABELS: Record<Mode, string> = {
  none: "Sem alt",
  bad: 'alt="imagem" (inútil)',
  good: "alt descritivo",
};

export default function AltTextDemo() {
  const [mode, setMode] = useState<Mode>("none");
  const [announced, setAnnounced] = useState("");

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <fieldset>
          <legend className="text-sm font-bold uppercase tracking-wide text-muted">
            Escolha o texto alternativo
          </legend>
          <div className="mt-3 flex flex-col gap-2">
            {(["none", "bad", "good"] as Mode[]).map((m) => (
              <label
                key={m}
                className="flex cursor-pointer items-center gap-3 rounded border-2 border-line px-3 py-2 has-[:checked]:border-ink has-[:checked]:bg-surface"
              >
                <input
                  type="radio"
                  name="altmode"
                  checked={mode === m}
                  onChange={() => {
                    setMode(m);
                    setAnnounced("");
                  }}
                  className="h-5 w-5 accent-ink"
                />
                <span className="font-medium">{LABELS[m]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* "imagem" decorativa (visual apenas) */}
        <div className="mt-6 flex items-end gap-2" aria-hidden="true">
          {[40, 55, 48, 70, 95].map((h, i) => (
            <div
              key={i}
              className="w-8 rounded-t bg-ink"
              style={{ height: h }}
            />
          ))}
          <span className="ml-2 self-center text-sm text-muted">
            (gráfico de vendas)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAnnounced(ANNOUNCE[mode])}
          className="mt-6 rounded bg-ink px-5 py-3 font-semibold text-paper hover:bg-ink-soft"
        >
          🔊 Simular leitor de tela
        </button>

        {/* região viva: anuncia de verdade para tecnologia assistiva */}
        <p className="sr-only" aria-live="polite">
          {announced}
        </p>
        {announced ? (
          <p className="mt-4 rounded-card border-2 border-ink bg-codebg p-4 text-paper">
            Leitor de tela anuncia: <strong>&ldquo;{announced}&rdquo;</strong>
          </p>
        ) : null}
      </div>

      <div>
        <CodeBlock tone={mode === "good" ? "right" : "wrong"}>
          {CODE[mode]}
        </CodeBlock>
        <p className="mt-3 text-base text-muted">
          {mode === "none"
            ? "Sem alt, o leitor lê o nome do arquivo — inútil para quem não vê."
            : mode === "bad"
              ? '"imagem" é redundante: o leitor já anuncia que é uma imagem.'
              : "Descreve a informação que a imagem transmite. (Decorativa? Use alt=\"\".)"}
        </p>
      </div>
    </div>
  );
}
