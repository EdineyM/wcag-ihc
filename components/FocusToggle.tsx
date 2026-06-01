"use client";

import { useState } from "react";
import { Kbd } from "./ui";

export default function FocusToggle() {
  const [hide, setHide] = useState(false);

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <input
          id="hidefocus"
          type="checkbox"
          checked={hide}
          onChange={(e) => setHide(e.target.checked)}
          className="h-5 w-5 accent-ink"
        />
        <label htmlFor="hidefocus" className="font-semibold">
          Remover o indicador de foco (o anti-padrão{" "}
          <code className="font-mono">outline: none</code>)
        </label>
      </div>

      <p className="mb-5 text-base">
        Use <Kbd>Tab</Kbd> para percorrer os botões e sinta a diferença.
      </p>

      <div
        className={
          hide
            ? "[&_button:focus]:outline-none [&_button:focus-visible]:outline-none"
            : ""
        }
      >
        <div className="flex flex-wrap gap-3">
          {["Início", "Sobre", "Demonstrações", "Referências"].map((b) => (
            <button
              key={b}
              type="button"
              className="rounded border-2 border-ink bg-surface px-5 py-3 font-semibold"
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {hide ? (
        <p className="mt-5 font-semibold text-danger">
          ✕ Sem o contorno, é impossível saber onde você está. É exatamente isso
          que o critério 2.4.7 (Foco Visível) impede.
        </p>
      ) : (
        <p className="mt-5 font-semibold text-success">
          ✓ O contorno amarelo mostra sempre onde está o foco do teclado.
        </p>
      )}
    </div>
  );
}
