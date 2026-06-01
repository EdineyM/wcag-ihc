import { Section, DemoCard, CodeBlock, Verdict } from "@/components/ui";
import ContrastChecker from "@/components/ContrastChecker";
import AltTextDemo from "@/components/AltTextDemo";
import KeyboardButtons from "@/components/KeyboardButtons";
import ColorDemo from "@/components/ColorDemo";
import FocusToggle from "@/components/FocusToggle";
import SpotTheBug from "@/components/SpotTheBug";

const nav = [
  { id: "definicao", label: "Definição" },
  { id: "historia", label: "História" },
  { id: "principios", label: "Princípios" },
  { id: "exemplos", label: "Exemplos" },
  { id: "aplicabilidade", label: "Aplicabilidade" },
  { id: "vantagens", label: "Vantagens" },
  { id: "conclusao", label: "Conclusão" },
  { id: "referencias", label: "Referências" },
];

const pour = [
  {
    l: "P",
    t: "Perceptível",
    d: "A informação precisa ser percebida: texto alternativo em imagens, legendas em vídeos, contraste suficiente e nunca depender só da cor.",
  },
  {
    l: "O",
    t: "Operável",
    d: "A interface precisa ser operável por qualquer um: tudo acessível por teclado, foco visível, tempo suficiente e sem flashes que causem convulsões.",
  },
  {
    l: "U",
    t: "Compreensível",
    d: "Conteúdo e operação claros: idioma da página declarado, comportamento previsível e mensagens de erro que ajudam a corrigir.",
  },
  {
    l: "R",
    t: "Robusto",
    d: "Funciona com tecnologias assistivas: marcação válida e o trio nome, função e valor correto — é aqui que entra a WAI-ARIA.",
  },
];

const historia = [
  { ano: "1999", v: "WCAG 1.0", d: "Primeira versão, muito acoplada ao HTML da época." },
  { ano: "2008", v: "WCAG 2.0", d: "A virada: princípios POUR, agnóstica de tecnologia; virou ISO/IEC 40500." },
  { ano: "2018", v: "WCAG 2.1", d: "+17 critérios para mobile, baixa visão e cognição." },
  { ano: "2023", v: "WCAG 2.2", d: "Versão estável atual: +9 critérios (foco, alvos de toque, autenticação)." },
  { ano: "~2028", v: "WCAG 3.0", d: "Em desenvolvimento: modelo graduado Bronze/Prata/Ouro (proposta)." },
];

const niveis = [
  { n: "A", t: "Mínimo / essencial", d: "Barreiras que bloqueiam o acesso. Ex.: teclado, alt, legendas.", destaque: false },
  { n: "AA", t: "Alvo prático e padrão legal", d: "Barreiras significativas. Ex.: contraste 4,5:1, foco visível, rótulos.", destaque: true },
  { n: "AAA", t: "Aprimorado / máximo", d: "Excelência; nem sempre viável para todo conteúdo. Ex.: contraste 7:1, Libras.", destaque: false },
];

const vantagens = [
  "Inclui ~1,3 bilhão de pessoas com deficiência (1 em cada 6 no mundo — OMS).",
  "Efeito “calçada rebaixada”: legendas, bom contraste e teclado ajudam todo mundo.",
  "Melhora SEO e desempenho — o buscador “lê” a página como um leitor de tela.",
  "Conformidade legal: evita processos (ADA, EAA, LBI 13.146/2015).",
  "Código mais semântico, limpo e fácil de manter.",
];

const desvantagens = [
  "Curva de aprendizado: são 86 critérios na 2.2 e muita documentação de apoio.",
  "Modelo “tudo ou nada”: uma única falha derruba o nível de conformidade.",
  "Conformidade não garante boa experiência — passar nos critérios ≠ usabilidade real.",
  "Custa caro quando deixado para o fim do projeto (faça desde o início).",
  "Automação detecta só ~30–40% dos problemas; o resto exige teste humano.",
  "Deficiências cognitivas ainda são consideradas sub-representadas na norma.",
];

const referencias = [
  "ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. NBR 17225: Acessibilidade em comunicação digital. Rio de Janeiro: ABNT, 2024.",
  "BRASIL. Lei nº 13.146, de 6 de julho de 2015. Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência). Brasília, DF: Presidência da República, 2015. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm. Acesso em: 1 jun. 2026.",
  "UNITED STATES. Department of Justice. Nondiscrimination on the Basis of Disability; Accessibility of Web Information and Services of State and Local Government Entities. Washington, DC: DOJ, 2024. Disponível em: https://www.ada.gov/resources/2024-03-08-web-rule/. Acesso em: 1 jun. 2026.",
  "WEBAIM. The WebAIM Million: an annual accessibility analysis of the top 1.000.000 home pages. 2025. Disponível em: https://webaim.org/projects/million/. Acesso em: 1 jun. 2026.",
  "WORLD HEALTH ORGANIZATION. Disability. Genebra: WHO, 2024. Disponível em: https://www.who.int/news-room/fact-sheets/detail/disability-and-health. Acesso em: 1 jun. 2026.",
  "WORLD WIDE WEB CONSORTIUM. Web Content Accessibility Guidelines (WCAG) 2.2. W3C Recommendation, 5 out. 2023. Disponível em: https://www.w3.org/TR/WCAG22/. Acesso em: 1 jun. 2026.",
  "WORLD WIDE WEB CONSORTIUM. WAI-ARIA Authoring Practices Guide (APG). [s.d.]. Disponível em: https://www.w3.org/WAI/ARIA/apg/. Acesso em: 1 jun. 2026.",
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <a
            href="#conteudo"
            className="border-b-4 border-accent text-lg font-extrabold tracking-tight"
          >
            WCAG na prática
          </a>
          <nav aria-label="Seções do seminário" className="overflow-x-auto">
            <ul className="flex gap-1 text-sm font-semibold">
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="block whitespace-nowrap rounded px-3 py-2 hover:bg-surface"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* HERO / CAPA */}
        <div className="bg-ink text-paper">
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
            <p className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold uppercase tracking-[0.15em] text-ink">
              Seminário · IHC0002 · UDESC
            </p>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
              Acessibilidade na web, <span className="text-accent">na prática</span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-line">
              As diretrizes <strong className="text-paper">WCAG</strong> explicadas e{" "}
              <strong className="text-paper">demonstradas ao vivo</strong>. Este
              próprio site é, ele mesmo, um exemplo de acessibilidade — navegue só
              com o teclado e veja o indicador de foco amarelo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#exemplos"
                className="rounded bg-accent px-6 py-3 text-lg font-bold text-ink hover:bg-accent-deep"
              >
                Ver demonstrações
              </a>
              <a
                href="#definicao"
                className="rounded border-2 border-paper px-6 py-3 text-lg font-bold text-paper hover:bg-paper hover:text-ink"
              >
                Começar do início
              </a>
            </div>
          </div>
        </div>

        {/* DEFINIÇÃO */}
        <Section
          id="definicao"
          num="01"
          kicker="Definição"
          title="O que é a WCAG"
          intro="WCAG (Web Content Accessibility Guidelines) é o conjunto de diretrizes técnicas do W3C que define como tornar o conteúdo da web acessível a pessoas com deficiência."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                Ela cobre deficiências visuais, auditivas, motoras, de fala,
                cognitivas, de linguagem e neurológicas. Seu maior mérito é
                transformar o conceito abstrato de “acessibilidade” em{" "}
                <strong>critérios testáveis e objetivos</strong>.
              </p>
              <p className="text-muted">
                Em <strong>Interação Humano-Computador</strong>, a acessibilidade
                é um pilar do design inclusivo e da usabilidade universal: projetar
                para a maior diversidade de pessoas e contextos de uso.
              </p>
            </div>
            <blockquote className="rounded-card bg-accent p-6 text-lg font-semibold text-ink">
              <span className="mb-2 block border-l-8 border-ink pl-4">
                “Acessibilidade web significa que pessoas com deficiência podem
                perceber, entender, navegar e interagir com a web.”
              </span>
              <cite className="block pl-4 text-base font-normal not-italic">
                — W3C / Web Accessibility Initiative (WAI)
              </cite>
            </blockquote>
          </div>
        </Section>

        {/* HISTÓRIA */}
        <Section
          id="historia"
          num="02"
          kicker="História"
          title="Da 1.0 ao futuro"
          intro="As versões são aditivas e coexistem — cada uma estende a anterior sem quebrar o que já existia."
        >
          <ol className="space-y-4">
            {historia.map((h) => (
              <li
                key={h.v}
                className="flex flex-col gap-1 rounded-card border-2 border-line p-5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-24 shrink-0 text-2xl font-extrabold">
                  {h.ano}
                </span>
                <span className="w-32 shrink-0 text-lg font-bold">{h.v}</span>
                <span className="text-lg text-muted">{h.d}</span>
              </li>
            ))}
          </ol>
        </Section>

        {/* PRINCÍPIOS */}
        <Section
          id="principios"
          num="03"
          kicker="Princípios"
          title="POUR — os 4 princípios"
          intro="Todo critério da WCAG pendura embaixo de um destes quatro princípios. Em inglês: Perceivable, Operable, Understandable, Robust."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {pour.map((p) => (
              <div
                key={p.l}
                className="rounded-card border-[3px] border-ink bg-surface p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-card bg-accent text-3xl font-extrabold text-ink">
                    {p.l}
                  </span>
                  <h3 className="text-2xl font-bold">{p.t}</h3>
                </div>
                <p className="mt-4 text-lg leading-relaxed text-muted">{p.d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* EXEMPLOS — demonstrações interativas */}
        <Section
          id="exemplos"
          num="04"
          kicker="Exemplos interativos"
          title="Veja a acessibilidade acontecer"
          intro="O coração deste protótipo: experimente cada princípio na prática. Tudo funciona por teclado e com leitor de tela."
        >
          <div className="space-y-10">
            <DemoCard
              title="🎯 Dinâmica em grupo: caça ao erro"
              hint="Antes de destrinchar cada caso: 60 segundos para a turma achar os 6 erros de acessibilidade na telinha. Quem acha mais?"
            >
              <SpotTheBug />
            </DemoCard>

            <DemoCard
              title="1. Contraste de cores (critério 1.4.3)"
              hint="Ajuste as cores e veja o contraste ser calculado pela fórmula oficial da WCAG."
            >
              <ContrastChecker />
            </DemoCard>

            <DemoCard
              title="2. Texto alternativo (critério 1.1.1)"
              hint="Escolha o alt e ouça como um leitor de tela anunciaria a imagem."
            >
              <AltTextDemo />
            </DemoCard>

            <DemoCard
              title="3. Semântica e teclado (critérios 2.1.1 e 4.1.2)"
              hint="A diferença entre um <div> clicável e um <button> de verdade."
            >
              <KeyboardButtons />
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <CodeBlock tone="wrong">
                  {'<div onclick="enviar()">Enviar</div>'}
                </CodeBlock>
                <CodeBlock tone="right">
                  {"<button type=\"submit\">Enviar</button>"}
                </CodeBlock>
              </div>
            </DemoCard>

            <DemoCard
              title="4. Não dependa só da cor (critério 1.4.1)"
              hint="Ligue a simulação de daltonismo e compare os dois padrões."
            >
              <ColorDemo />
            </DemoCard>

            <DemoCard
              title="5. Foco visível (critério 2.4.7)"
              hint="A assinatura visual deste site — e por que remover o foco é um erro grave."
            >
              <FocusToggle />
            </DemoCard>

            <DemoCard
              title="Bônus: rótulo de verdade vs. placeholder (critério 3.3.2)"
              hint="O placeholder some quando você digita e tem contraste fraco — não é rótulo."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <CodeBlock tone="wrong">
                    {'<input type="email" placeholder="E-mail">'}
                  </CodeBlock>
                  <input
                    type="email"
                    placeholder="E-mail"
                    className="mt-3 w-full rounded border-2 border-line px-3 py-2"
                    aria-label="Exemplo de campo só com placeholder (anti-padrão)"
                  />
                </div>
                <div>
                  <CodeBlock tone="right">
                    {'<label for="em">E-mail</label>\n<input id="em" type="email">'}
                  </CodeBlock>
                  <div className="mt-3">
                    <label htmlFor="em" className="block font-semibold">
                      E-mail
                    </label>
                    <input
                      id="em"
                      type="email"
                      autoComplete="email"
                      className="mt-1 w-full rounded border-2 border-ink px-3 py-2"
                    />
                  </div>
                </div>
              </div>
            </DemoCard>
          </div>
        </Section>

        {/* APLICABILIDADE */}
        <Section
          id="aplicabilidade"
          num="05"
          kicker="Aplicabilidade"
          title="Onde se aplica e em que nível"
          intro="A WCAG vale para sites, aplicações web, PDFs e — desde a 2.1 — para mobile. O alvo prático é o nível AA."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {niveis.map((n) => (
              <div
                key={n.n}
                className={`rounded-card border-[3px] p-6 ${
                  n.destaque
                    ? "border-ink bg-accent text-ink"
                    : "border-ink bg-surface"
                }`}
              >
                <span className="inline-block rounded-full bg-ink px-4 py-1 text-lg font-extrabold text-paper">
                  {n.n}
                </span>
                <h3 className="mt-4 text-xl font-bold">{n.t}</h3>
                <p
                  className={`mt-2 text-base ${
                    n.destaque ? "text-ink" : "text-muted"
                  }`}
                >
                  {n.d}
                </p>
                {n.destaque ? (
                  <p className="mt-3 text-sm font-bold uppercase tracking-wide">
                    ← Mire aqui
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-card border-2 border-line p-6">
              <h3 className="text-xl font-bold">Como testar</h3>
              <ul className="mt-3 space-y-2 text-lg text-muted">
                <li>
                  <strong className="text-ink">Automático:</strong> axe DevTools,
                  WAVE, Lighthouse.
                </li>
                <li>
                  <strong className="text-ink">Manual:</strong> navegação por
                  teclado, leitor de tela (NVDA, VoiceOver), zoom 400%.
                </li>
              </ul>
            </div>
            <div className="rounded-card border-2 border-line p-6">
              <h3 className="text-xl font-bold">A regra dos 30–40%</h3>
              <p className="mt-3 text-lg text-muted">
                Ferramentas automáticas detectam apenas{" "}
                <strong className="text-ink">~30–40%</strong> dos problemas. Os
                outros 60–70% exigem julgamento humano e teste com usuários reais.
              </p>
            </div>
          </div>
        </Section>

        {/* VANTAGENS / DESVANTAGENS */}
        <Section
          id="vantagens"
          num="06"
          kicker="Vantagens e desvantagens"
          title="Os dois lados"
          intro="Acessibilidade traz ganhos enormes, mas adotar a WCAG também tem desafios reais — vale conhecê-los."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-card border-[3px] border-success p-6">
              <h3 className="flex items-center gap-2 text-2xl font-bold">
                <Verdict ok={true}>Vantagens</Verdict>
              </h3>
              <ul className="mt-5 space-y-3 text-lg">
                {vantagens.map((v) => (
                  <li key={v} className="flex gap-3">
                    <span aria-hidden="true" className="font-bold text-success">
                      ✓
                    </span>
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border-[3px] border-danger p-6">
              <h3 className="flex items-center gap-2 text-2xl font-bold">
                <Verdict ok={false}>Desvantagens / desafios</Verdict>
              </h3>
              <ul className="mt-5 space-y-3 text-lg">
                {desvantagens.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden="true" className="font-bold text-danger">
                      ✕
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* CONCLUSÃO */}
        <Section
          id="conclusao"
          num="07"
          kicker="Conclusão"
          title="Comece amanhã"
          intro="WCAG é o mapa — o que medir. O destino é a experiência real das pessoas."
        >
          <div className="rounded-card bg-ink p-8 text-paper md:p-10">
            <ol className="grid gap-4 text-xl md:grid-cols-2">
              {[
                "Declare o lang da página.",
                "Corrija o contraste (o erro nº 1, em 79% das páginas).",
                "alt significativo em toda imagem.",
                "label em todo input.",
                "Navegue tudo só com o teclado.",
              ].map((c, i) => (
                <li key={c} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-extrabold text-ink"
                  >
                    {i + 1}
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-l-8 border-accent pl-5 text-2xl font-bold leading-snug">
              Busque o nível AA, automatize o que der e teste com teclado, leitor
              de tela e usuários reais.
            </p>
          </div>
        </Section>

        {/* REFERÊNCIAS */}
        <Section
          id="referencias"
          num="08"
          kicker="Referências (ABNT)"
          title="Fontes consultadas"
          intro="Referências no padrão ABNT (NBR 6023). Lembre-se de adicionar o livro base da disciplina."
        >
          <ol className="space-y-4 text-base leading-relaxed">
            {referencias.map((r) => (
              <li
                key={r}
                className="border-l-4 border-line pl-4 [text-indent:0]"
              >
                {r}
              </li>
            ))}
          </ol>
        </Section>
      </main>

      <footer className="border-t-2 border-ink bg-ink text-paper">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <p className="text-lg font-bold">WCAG na prática</p>
          <p className="mt-2 max-w-2xl text-base text-line">
            Protótipo interativo para o seminário de Interação Humano-Computador
            (IHC0002 · UDESC). Construído com Next.js e Tailwind CSS; o próprio
            site segue as diretrizes WCAG que apresenta.
          </p>
          <p className="mt-4 text-sm text-muted">
            Conteúdo de estudo — revise, entenda e adapte antes de apresentar.
          </p>
        </div>
      </footer>
    </>
  );
}
