/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";

import { ghs08 } from "./GefahrZeichen.ts";

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [GefahrAnzeige] = Object.values(
  import.meta.glob<Component>("./GefahrAnzeige.vue", { import: "default", eager: true }),
) as [Component];

const worte = { schutzbrille: "w-brille", ghs07: "w-07", ghs08: "w-08", ghs09: "w-09", hinweis: "w-hinweis" };

describe("GefahrAnzeige", () => {
  it("zeigt jedes Zeichen mit seinem Wort", async () => {
    const props = { stoffe: [{ zeichen: ["ghs07", "ghs08", "ghs09"], text: "w-stoff" }], worte };
    const html = await renderToString(createSSRApp({ render: () => h(GefahrAnzeige, props) }));
    for (const text of [...Object.values(worte), "w-stoff"]) expect(html).toContain(text);
    expect(html.match(/<svg/g)).toHaveLength(4);
    expect(html).toContain(ghs08.pfade[0]!.d);
  });
});
