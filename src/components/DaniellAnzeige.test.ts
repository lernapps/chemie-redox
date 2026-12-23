/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

import { ANODE, ELEKTRONEN, IONEN, KATHODE, WAND, WANDERUNG } from "./DaniellAnzeige.ts";
import { zaehle } from "./UebergabeAnzeige.ts";

/** Atome und Ladung einer Seite der Gleichung. */
function summe(seite: string): [Record<string, number>, number] {
  const atome: Record<string, number> = {};
  let ladung = 0;
  for (const teil of seite.split(" + ")) {
    const z = zaehle(teil);
    ladung += z.ladung;
    for (const [zeichen, n] of Object.entries(z.atome)) atome[zeichen] = (atome[zeichen] ?? 0) + n;
  }
  return [atome, ladung];
}

const geht_auf = (gleichung: string): void => {
  const [links, rechts] = gleichung.split(" → ") as [string, string];
  expect(summe(links), gleichung).toEqual(summe(rechts));
};

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [DaniellAnzeige] = Object.values(
  import.meta.glob<Component>("./DaniellAnzeige.vue", { import: "default", eager: true }),
) as [Component];

const worte = {
  teilchen: "wort-teilchen",
  formel: "wort-formel",
  zink: "wort-zink",
  kupfer: "wort-kupfer",
  zinkloesung: "wort-zinkloesung",
  kupferloesung: "wort-kupferloesung",
  trennwand: "wort-trennwand",
  anode: "wort-anode",
  kathode: "wort-kathode",
  oxidation: "wort-oxidation",
  reduktion: "wort-reduktion",
};

describe("Daniell-Element", () => {
  it("lässt nur Sulfat-Ionen durch die Trennwand wandern, zum Zink", () => {
    expect(WANDERUNG.map((p) => p.teilchen)).toEqual(["SO₄²⁻"]);
    for (const p of WANDERUNG) {
      expect(p.x0).toBeGreaterThan(WAND);
      expect(p.x1).toBeLessThan(WAND);
    }
  });
  it("führt die Elektronen im Draht vom Zink (links) zum Kupfer (rechts)", () => {
    for (const p of ELEKTRONEN) expect(p.x1).toBeGreaterThan(p.x0);
  });
  it("hat Zink-Ionen nur links, Kupfer-Ionen nur rechts, beide Seiten ungeladen", () => {
    for (const links of [true, false]) {
      const seite = IONEN.filter((ion) => ion.x < WAND === links);
      expect(seite.map((ion) => ion.formel)).toContain(links ? "Zn²⁺" : "Cu²⁺");
      expect(seite.reduce((s, ion) => s + zaehle(ion.formel).ladung, 0)).toBe(0);
    }
  });
  it("hat Teilgleichungen, bei denen Atome und Ladung stimmen", () => {
    [ANODE, KATHODE].forEach(geht_auf);
  });
  it("zeigt Beschreibung, alle Wörter, Spannung und beide Gleichungen", async () => {
    const props = { beschreibung: "Bildbeschreibung", spannung: "etwa 1,1 V", worte };
    const html = await renderToString(createSSRApp({ render: () => h(DaniellAnzeige, props) }));
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Bildbeschreibung"');
    for (const text of [...Object.values(worte), "etwa 1,1 V", ANODE, KATHODE]) expect(html).toContain(text);
  });
});
