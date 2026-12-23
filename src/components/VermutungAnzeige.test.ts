/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [VermutungAnzeige] = Object.values(
  import.meta.glob<Component>("./VermutungAnzeige.vue", { import: "default", eager: true }),
) as [Component];

describe("VermutungAnzeige", () => {
  it("zeigt Frage und Optionen, vor der Wahl keine Rückmeldung", async () => {
    const props = {
      frage: "w-frage",
      optionen: [{ text: "w-a" }, { text: "w-b" }],
      worte: { merken: "w-merken", notiert: "w-notiert" },
    };
    const html = await renderToString(createSSRApp({ render: () => h(VermutungAnzeige, props) }));
    for (const text of ["w-frage", "w-a", "w-b", "w-merken"]) expect(html).toContain(text);
    expect(html).not.toContain("w-notiert");
  });
});
