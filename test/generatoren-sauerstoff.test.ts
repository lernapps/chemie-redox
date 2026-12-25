// Generatoren: ohne die Seite (naive Löser) liegt man meist falsch (Regeln §4). Gezählt wird, wie die Seite zieht:
// jede verschiedene Aufgabe einmal (taskSeeds).
import { describe, expect, it } from "vite-plus/test";

import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import type { Generated } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/types.ts";
import { taskSeeds } from "../node_modules/@lernapps/app-templates/runtime/explainer/exercises.ts";
import { loadSite } from "../node_modules/@lernapps/app-templates/runtime/explainer/load.ts";

const site = loadSite(new URL("..", import.meta.url).pathname, 0);

interface Block {
  readonly type: string;
  readonly blocks?: readonly Block[];
}

function generierte(blocks: readonly Block[]): Generated[] {
  return blocks.flatMap((b) => [
    ...(b.type === "generated" ? [b as unknown as Generated] : []),
    ...generierte(b.blocks ?? []),
  ]);
}

/** Je Generator die naiven Antworten, die man ohne die Seite geben könnte. */
export const naiv: Record<string, number[]> = {
  "oxide-zaehlen": [0, 1, 2, 3],
};

describe("Generatoren Kapitel 1", () => {
  const specs = site.chapters
    .filter((c) => c.id === "sauerstoff")
    .flatMap((c) => c.pages.flatMap((p) => generierte(p.blocks)));
  it("hat naive Löser für jeden Generator", () => {
    expect(specs.map((s) => s.id).filter((id) => !(id in naiv))).toEqual([]);
  });
  for (const spec of specs) {
    it(`${spec.id}: naive Antworten treffen höchstens in 30 %`, () => {
      const answers = taskSeeds(spec, site.data).map((seed) => Number(generate(spec, seed, site.data).answer));
      for (const fest of naiv[spec.id] ?? []) {
        expect(answers.filter((a) => a === fest).length / answers.length).toBeLessThanOrEqual(0.3);
      }
    });
  }
});
