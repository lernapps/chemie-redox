/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [VersuchAufdecken] = Object.values(
  import.meta.glob<Component>("./VersuchAufdecken.vue", { import: "default", eager: true }),
) as [Component];

describe("VersuchAufdecken", () => {
  it("zeigt vor dem Knopfdruck nur den Knopf, nicht den Ausgang", async () => {
    const props = {
      knopf: "w-knopf",
      satz: "w-satz",
      alt: "w-alt",
      bildzeile: "w-zeile",
      titel: "w-titel",
      kopf: ["w-kopf"],
      zeilen: [{ versuch: "w-versuch", ergebnis: "w-ergebnis" }],
      nachsatz: "w-nachsatz",
    };
    const html = await renderToString(createSSRApp({ render: () => h(VersuchAufdecken, props) }));
    expect(html).toContain("w-knopf");
    for (const text of ["w-satz", "w-alt", "w-zeile", "w-titel", "w-versuch", "w-nachsatz"])
      expect(html).not.toContain(text);
  });
});
