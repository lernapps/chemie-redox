/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { createSSRApp, h, type Component } from "vue";
import { renderToString } from "vue/server-renderer";
import { versucheOffen } from "./NachVersuch.ts";

// Über Vite geladen: die Typprüfung von `vp check` kennt keine .vue-Dateien.
const [NachVersuch] = Object.values(
  import.meta.glob<Component>("./NachVersuch.vue", { import: "default", eager: true }),
) as [Component];

const render = () =>
  renderToString(createSSRApp({ render: () => h(NachVersuch, { text: "w-erklaerung", vorher: "w-vorher" }) }));

describe("NachVersuch", () => {
  it("zeigt die Erklärung erst, wenn die Versuche aufgedeckt sind", async () => {
    expect(await render()).toContain("w-vorher");
    expect(await render()).not.toContain("w-erklaerung");
    versucheOffen.value = true;
    expect(await render()).toContain("w-erklaerung");
    versucheOffen.value = false;
  });
});
