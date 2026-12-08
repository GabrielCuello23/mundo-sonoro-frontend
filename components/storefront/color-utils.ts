import type { CSSProperties } from "react";
import type { LandingBlock } from "./landing-blocks";

export function validColor(value: unknown): string | undefined {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : undefined;
}

export function colorContrast(color: string): string {
  if (!validColor(color)) return "#0b0d0b";
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(color.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#0b0d0b" : "#ffffff";
}

export function sectionColors(block: LandingBlock | undefined): CSSProperties {
  const background = validColor(block?.settings.sectionColor);
  const button = validColor(block?.settings.buttonColor);
  return {
    ...(background ? { "--section-background": background, "--section-foreground": colorContrast(background) } : {}),
    ...(button ? { "--section-button": button, "--section-on-button": colorContrast(button) } : {}),
  } as CSSProperties;
}
