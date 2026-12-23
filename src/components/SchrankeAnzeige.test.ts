/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [SchrankeAnzeige] = Object.values(
  import.meta.glob<Component>("./SchrankeAnzeige.vue", { import: "default", eager: true }),
) as [Component];

describe("SchrankeAnzeige", () => {
  it("ist am Anfang ein geschlossener Knopf", async () => {
    const html = await renderToString(createSSRApp({ render: () => h(SchrankeAnzeige, { knopf: "w-knopf" }) }));
    expect(html).toContain("w-knopf");
    expect(html).toContain('aria-expanded="false"');
  });
});
