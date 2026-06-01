"use client";

import { useState } from "react";
import { Kbd } from "./ui";

export default function KeyboardButtons() {
  const [divCount, setDivCount] = useState(0);
  const [btnCount, setBtnCount] = useState(0);

  return (
    <div>
      <p className="mb-6 text-base">
        Tente <strong>sem o mouse</strong>: use <Kbd>Tab</Kbd> para alcançar e{" "}
        <Kbd>Enter</Kbd> / <Kbd>Espaço</Kbd> para ativar cada elemento.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* ERRADO: div clicável */}
        <div className="rounded-card border-[3px] border-danger p-5">
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-danger">
            ✕ &lt;div onClick&gt;
          </p>
          {/* Intencionalmente quebrado: sem foco, sem teclado */}
          <div
            onClick={() => setDivCount((c) => c + 1)}
            className="cursor-pointer select-none rounded bg-ink px-5 py-3 text-center font-semibold text-paper"
          >
            Enviar
          </div>
          <p className="mt-4 text-base">
            Ativações: <strong>{divCount}</strong>
          </p>
          <p className="mt-1 text-sm text-muted">
            Não recebe foco nem responde ao teclado — só ao mouse.
          </p>
        </div>

        {/* CERTO: button nativo */}
        <div className="rounded-card border-[3px] border-success p-5">
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-success">
            ✓ &lt;button&gt;
          </p>
          <button
            type="button"
            onClick={() => setBtnCount((c) => c + 1)}
            className="rounded bg-ink px-5 py-3 font-semibold text-paper hover:bg-ink-soft"
          >
            Enviar
          </button>
          <p className="mt-4 text-base">
            Ativações: <strong>{btnCount}</strong>
          </p>
          <p className="mt-1 text-sm text-muted">
            Focável e operável por teclado — sem nenhum código extra.
          </p>
        </div>
      </div>
    </div>
  );
}
