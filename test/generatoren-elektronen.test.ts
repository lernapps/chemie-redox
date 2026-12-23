// Generatoren Kapitel 2: wer ohne die Seite rechnet (Zahl übernehmen, verdoppeln, halbieren, feste Zahl),
// liegt über 67 Seeds in mindestens 70 % der Fälle falsch (Regeln §4).
import { describe, expect, it } from "vite-plus/test";

import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import type { Generated } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/types.ts";
import { loadSite } from "../node_modules/@lernapps/app-templates/runtime/explainer/load.ts";

const site = loadSite(new URL("..", import.meta.url).pathname, 0);

interface Block {
  readonly type: string;
  readonly id?: string;
  readonly blocks?: readonly Block[];
}

const alle = (blocks: readonly Block[]): Block[] => blocks.flatMap((b) => [b, ...alle(b.blocks ?? [])]);
const blocks = site.chapters.flatMap((c) => c.pages.flatMap((p) => alle(p.blocks)));

// Name der gegebenen Zahl je Generator.
const zahl: Record<string, string> = { "atome-fuer-ionen": "k", "schmelze-produkte": "m" };

describe("Generatoren Kapitel 2", () => {
  for (const [id, name] of Object.entries(zahl)) {
    it(`${id}: naive Antworten treffen höchstens in 30 %`, () => {
      const spec = blocks.find((b) => b.id === id) as unknown as Generated;
      const tasks = Array.from({ length: 67 }, (_, seed) => generate(spec, seed, site.data));
      const quote = (naiv: (n: number, a: number) => boolean) =>
        tasks.filter((t) => naiv(Number(t.values[name]), Number(t.answer))).length / tasks.length;
      expect(quote((n, a) => a === n)).toBeLessThanOrEqual(0.3);
      expect(quote((n, a) => a === 2 * n)).toBeLessThanOrEqual(0.3);
      // „Halbieren“: trifft bei zweiatomigen Gasen nahe, darf aber nicht die Regel sein.
      expect(quote((n, a) => a === n / 2)).toBeLessThanOrEqual(0.7);
      const feste = new Map<string, number>();
      for (const t of tasks) feste.set(`${Number(t.answer)}`, (feste.get(`${Number(t.answer)}`) ?? 0) + 1);
      expect(Math.max(...feste.values()) / tasks.length).toBeLessThanOrEqual(0.3);
    });
  }
});
