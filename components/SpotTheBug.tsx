"use client";

import { useEffect, useState, type ReactNode } from "react";

type Bug = {
  id: string;
  criterio: string;
  titulo: string;
  explicacao: string;
};

const BUGS: Bug[] = [
  {
    id: "img",
    criterio: "1.1.1",
    titulo: "Imagem sem texto alternativo",
    explicacao: "A foto da pizza não tem alt — o leitor de tela lê o nome do arquivo.",
  },
  {
    id: "contraste",
    criterio: "1.4.3",
    titulo: "Contraste insuficiente",
    explicacao: "A descrição em cinza-claro sobre branco fica bem abaixo de 4,5:1.",
  },
  {
    id: "cor",
    criterio: "1.4.1",
    titulo: "Informação transmitida só pela cor",
    explicacao: "O status “Disponível” depende só do verde — sem ícone ou rótulo claro.",
  },
  {
    id: "label",
    criterio: "3.3.2",
    titulo: "Campo sem rótulo",
    explicacao: "O cupom só tem placeholder: some ao digitar e o leitor não anuncia.",
  },
  {
    id: "btn",
    criterio: "4.1.2",
    titulo: "Botão que é uma <div>",
    explicacao: "“Adicionar” é uma div: não recebe foco nem funciona no teclado.",
  },
  {
    id: "link",
    criterio: "2.4.4",
    titulo: "Link sem nome acessível",
    explicacao: "O botão de favoritar (♡) não tem texto — o leitor anuncia só “link”.",
  },
];

export default function SpotTheBug() {
  const [found, setFound] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState(false);
  const [time, setTime] = useState<number | null>(null);
  const [msg, setMsg] = useState("");

  const total = BUGS.length;
  const count = BUGS.filter((b) => found[b.id] || revealed).length;
  const shown = (id: string) => !!found[id] || revealed;

  useEffect(() => {
    if (time === null) return;
    if (time <= 0) {
      setRevealed(true);
      setMsg("Tempo esgotado! Os erros foram revelados.");
      return;
    }
    const t = setTimeout(() => setTime((x) => (x ?? 1) - 1), 1000);
    return () => clearTimeout(t);
  }, [time]);

  function hit(bug: Bug) {
    if (found[bug.id] || revealed) return;
    setFound((f) => ({ ...f, [bug.id]: true }));
    setMsg(`Achou: ${bug.titulo} — critério ${bug.criterio}.`);
  }

  function reset() {
    setFound({});
    setRevealed(false);
    setTime(null);
    setMsg("Dinâmica reiniciada.");
  }

  // Função (não componente) p/ não remontar os botões a cada tique do timer.
  const spot = (id: string, className: string, children: ReactNode) => {
    const on = shown(id);
    const bug = BUGS.find((b) => b.id === id)!;
    return (
      <button
        type="button"
        onClick={() => hit(bug)}
        aria-pressed={on}
        aria-label={
          on
            ? `Erro encontrado: ${bug.titulo}`
            : "Elemento suspeito — clique para investigar"
        }
        className={`relative cursor-pointer rounded bg-transparent p-0 text-left ${
          on ? "outline outline-4 outline-danger" : ""
        } ${className}`}
      >
        {children}
        {on ? (
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-danger text-xs font-bold text-paper"
          >
            ✕
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <div>
      <p className="mb-5 text-base">
        Esta telinha tem <strong>{total} erros de acessibilidade</strong>. Clique
        em tudo que achar suspeito — cada acerto revela o critério WCAG violado.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        {/* MOCKUP com os erros plantados */}
        <div className="rounded-card border-2 border-ink bg-paper p-5">
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">
            🍕 Pizzaria (exemplo)
          </p>

          {spot(
            "img",
            "block w-full",
            <span
              className="flex h-36 w-full items-center justify-center rounded bg-surface text-6xl"
              aria-hidden="true"
            >
              🍕
            </span>,
          )}

          <h4 className="mt-4 text-xl font-bold">Pizza Margherita</h4>

          {spot(
            "contraste",
            "mt-1 block",
            <span className="block" style={{ color: "#BDBDBD" }}>
              Molho de tomate, mussarela de búfala e manjericão fresco.
            </span>,
          )}

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-2xl font-extrabold">R$ 49,90</span>
            {spot(
              "cor",
              "",
              <span className="font-bold" style={{ color: "#2E7D32" }}>
                ● Disponível
              </span>,
            )}
          </div>

          {spot(
            "label",
            "mt-4 block w-full",
            <span className="block w-full rounded border-2 border-line px-3 py-2 text-muted">
              Cupom de desconto
            </span>,
          )}

          <div className="mt-4 flex items-stretch gap-3">
            {spot(
              "btn",
              "grow",
              <span className="block rounded bg-ink px-5 py-3 text-center font-semibold text-paper">
                Adicionar ao carrinho
              </span>,
            )}
            {spot(
              "link",
              "",
              <span
                className="block rounded border-2 border-ink px-4 py-3 text-xl"
                aria-hidden="true"
              >
                ♡
              </span>,
            )}
          </div>
        </div>

        {/* PLACAR / lista de erros */}
        <div>
          <ul className="grid gap-2">
            {BUGS.map((b, i) => {
              const on = shown(b.id);
              return (
                <li
                  key={b.id}
                  className={`rounded border-2 p-3 ${
                    on ? "border-success bg-surface" : "border-line"
                  }`}
                >
                  {on ? (
                    <>
                      <p className="font-bold">
                        {b.titulo}{" "}
                        <span className="font-normal text-muted">
                          · {b.criterio}
                        </span>
                      </p>
                      <p className="text-sm text-muted">{b.explicacao}</p>
                    </>
                  ) : (
                    <p className="text-muted">
                      🔍 Erro {i + 1} — ainda não encontrado
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* CONTROLES */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <p className="text-lg font-extrabold" aria-live="polite">
          {count} / {total} erros
        </p>
        <button
          type="button"
          onClick={() => {
            setTime(60);
            setMsg("Rodada iniciada: 60 segundos!");
          }}
          className="rounded bg-accent px-4 py-2 font-bold text-ink hover:bg-accent-deep"
        >
          ▶ Rodada de 60s
        </button>
        {time !== null ? (
          <span className="font-mono text-lg font-bold" aria-hidden="true">
            {time <= 0 ? "Tempo!" : `${time}s`}
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setRevealed(true);
            setMsg("Todos os erros foram revelados.");
          }}
          className="rounded border-2 border-ink px-4 py-2 font-semibold hover:bg-ink hover:text-paper"
        >
          Revelar todos
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded border-2 border-ink px-4 py-2 font-semibold hover:bg-ink hover:text-paper"
        >
          Reiniciar
        </button>
      </div>

      <p className="sr-only" aria-live="assertive">
        {msg}
      </p>
    </div>
  );
}
