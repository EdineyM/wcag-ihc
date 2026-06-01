/**
 * Cálculo de contraste segundo a fórmula oficial da WCAG.
 * Referência: https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html
 *
 * Funções puras (sem dependências) — fáceis de testar e de explicar na arguição.
 */

export type RGB = [number, number, number];

/** Converte "#FFD400" ou "#FD0" em [r, g, b] (0–255). Retorna null se inválido. */
export function hexToRgb(hex: string): RGB | null {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Lineariza um canal sRGB (0–255) para o cálculo de luminância. */
function linearize(channel: number): number {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/** Luminância relativa (0 = preto, 1 = branco). */
export function relativeLuminance([r, g, b]: RGB): number {
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/** Razão de contraste entre duas cores hex (de 1:1 a 21:1). null se alguma cor for inválida. */
export function contrastRatio(hex1: string, hex2: string): number | null {
  const a = hexToRgb(hex1);
  const b = hexToRgb(hex2);
  if (!a || !b) return null;
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
