// Generatoren Kapitel 2: wer ohne die Seite rechnet (Zahl übernehmen, verdoppeln, halbieren, feste Zahl),
// liegt in mindestens 70 % der
// Aufgaben falsch (Regeln §4). Gezählt wird, wie die Seite zieht: jede verschiedene Aufgabe einmal (taskSeeds).
import { describe, expect, it } from "vite-plus/test";

import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import type { Generated } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/types.ts";
import { taskSeeds } from "../node_modules/@lernapps/app-templates/runtime/explainer/exercises.ts";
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
      const tasks = taskSeeds(spec, site.data).map((seed) => generate(spec, seed, site.data));
      // naiv(task): die gegebene Zahl mit einem festen Faktor, ohne auf die Ladungen zu schauen.
      for (const faktor of [1, 2, 1 / 2, 3 / 2, 1 / 3, 2 / 3, 3 / 4, 3]) {
        const treffer = tasks.filter((t) => Math.abs(Number(t.answer) - faktor * Number(t.values[name])) < 1e-9);
        expect(treffer.length / tasks.length, `Faktor ${faktor}`).toBeLessThanOrEqual(0.3);
      }
      const feste = new Map<string, number>();
      for (const t of tasks) feste.set(`${Number(t.answer)}`, (feste.get(`${Number(t.answer)}`) ?? 0) + 1);
      expect(Math.max(...feste.values()) / tasks.length).toBeLessThanOrEqual(0.3);
    });
  }
});
