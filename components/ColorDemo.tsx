"use client";

import { useState } from "react";

export default function ColorDemo() {
  const [cb, setCb] = useState(false);

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <input
          id="cb"
          type="checkbox"
          checked={cb}
          onChange={(e) => setCb(e.target.checked)}
          className="h-5 w-5 accent-ink"
        />
        <label htmlFor="cb" className="font-semibold">
          Simular daltonismo (deuteranopia)
        </label>
      </div>

      <div
        className="grid gap-6 md:grid-cols-2"
        style={cb ? { filter: "url(#deuteranopia)" } : undefined}
      >
        {/* ERRADO: só a cor */}
        <div className="rounded-card border-[3px] border-danger p-5">
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-danger">
            ✕ Status só pela cor
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-5 w-5 rounded-full"
                style={{ background: "#2E7D32" }}
              />
              Pagamento #1024
            </li>
            <li className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-5 w-5 rounded-full"
                style={{ background: "#C62828" }}
              />
              Pagamento #1025
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            Para ~8% dos homens, os dois pontos ficam idênticos.
          </p>
        </div>

        {/* CERTO: cor + ícone + texto */}
        <div className="rounded-card border-[3px] border-success p-5">
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-success">
            ✓ Cor + ícone + texto
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span aria-hidden="true" style={{ color: "#2E7D32" }}>
                ✓
              </span>
              <span>
                <strong>Aprovado</strong> — Pagamento #1024
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" style={{ color: "#C62828" }}>
                ✕
              </span>
              <span>
                <strong>Recusado</strong> — Pagamento #1025
              </span>
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            O ícone e o rótulo mantêm o sentido para todos.
          </p>
        </div>
      </div>

      {/* Filtro SVG de simulação (deuteranopia) — aproximação */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id="deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
