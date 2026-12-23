/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [TabelleAnzeige] = Object.values(
  import.meta.glob<Component>("./TabelleAnzeige.vue", { import: "default", eager: true }),
) as [Component];

describe("TabelleAnzeige", () => {
  it("zeigt Titel, Kopf und Zellen", async () => {
    const props = { titel: "w-titel", kopf: ["w-kopf"], zeilen: [["w-zelle"]] };
    const html = await renderToString(createSSRApp({ render: () => h(TabelleAnzeige, props) }));
    for (const text of ["w-titel", "w-kopf", "w-zelle"]) expect(html).toContain(text);
  });
});
