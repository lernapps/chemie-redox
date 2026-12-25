/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

import { ANODE, ELEKTRONEN, IONEN, KATHODE, WANDERUNG } from "./ElektrolyseAnzeige.ts";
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
const [ElektrolyseAnzeige] = Object.values(
  import.meta.glob<Component>("./ElektrolyseAnzeige.vue", { import: "default", eager: true }),
) as [Component];

const worte = {
  teilchen: "wort-teilchen",
  formel: "wort-formel",
  quelle: "wort-quelle",
  graphit: "wort-graphit",
  loesung: "wort-loesung",
  zink: "wort-zink",
  iod: "wort-iod",
  anode: "wort-anode",
  kathode: "wort-kathode",
  oxidation: "wort-oxidation",
  reduktion: "wort-reduktion",
};

describe("Elektrolyse von Zinkiodid", () => {
  it("lässt Kationen zum Minuspol (links) und Anionen zum Pluspol (rechts) wandern", () => {
    for (const p of WANDERUNG) expect(Math.sign(p.x1 - p.x0)).toBe(-Math.sign(zaehle(p.teilchen).ladung));
  });
  it("führt die Elektronen zur Kathode hin und von der Anode weg", () => {
    const [kathode, anode] = ELEKTRONEN;
    expect(kathode!.y1).toBeGreaterThan(kathode!.y0);
    expect(anode!.y1).toBeLessThan(anode!.y0);
  });
  it("zeigt eine ungeladene Lösung", () => {
    expect(IONEN.reduce((s, ion) => s + zaehle(ion.formel).ladung, 0)).toBe(0);
  });
  it("hat Teilgleichungen, bei denen Atome und Ladung stimmen", () => {
    [ANODE, KATHODE].forEach(geht_auf);
  });
  it("zeigt Beschreibung, alle Wörter und beide Gleichungen", async () => {
    const props = { beschreibung: "Bildbeschreibung", worte };
    const html = await renderToString(createSSRApp({ render: () => h(ElektrolyseAnzeige, props) }));
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Bildbeschreibung"');
    for (const text of [...Object.values(worte), ANODE, KATHODE]) expect(html).toContain(text);
  });
});
