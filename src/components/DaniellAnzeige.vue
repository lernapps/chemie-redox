<script setup lang="ts">
// Daniell-Element, selbst gezeichnet. Zeigt nur, keine Übung.
import { ANODE, ELEKTRONEN, IONEN, KATHODE, WAND, WANDERUNG } from "./DaniellAnzeige.ts";

type Worte = {
  teilchen: string;
  formel: string;
  zink: string;
  kupfer: string;
  motor: string;
  zinkloesung: string;
  kupferloesung: string;
  trennwand: string;
  anode: string;
  kathode: string;
  oxidation: string;
  reduktion: string;
};

defineProps<{ beschreibung: string; worte: Worte }>();

/** Spitze eines waagrechten Pfeils. */
const spitze = (x0: number, x1: number, y: number): string => {
  const zurueck = x1 > x0 ? x1 - 9 : x1 + 9;
  return `M${x0} ${y} H${x1} M${zurueck} ${y - 6} L${x1} ${y} L${zurueck} ${y + 6}`;
};
</script>

<template>
  <div class="daniell">
    <span class="daniell-ebene daniell-ebene-teilchen">{{ worte.teilchen }}</span>
    <svg class="daniell-bild" viewBox="0 0 320 330" role="img" :aria-label="beschreibung">
      <rect class="daniell-zinkloesung" x="12" y="126" :width="WAND - 12" height="122" />
      <rect class="daniell-kupferloesung" :x="WAND" y="126" :width="308 - WAND" height="122" />
      <path class="daniell-linie" d="M12 108 V248 H308 V108" />
      <rect class="daniell-wand" :x="WAND - 5" y="112" width="10" height="136" />

      <rect class="daniell-zink" x="34" y="94" width="18" height="138" />
      <rect class="daniell-kupfer" x="268" y="94" width="18" height="138" />
      <path class="daniell-linie" d="M43 94 V30 H142 M178 30 H277 V94" />
      <circle class="daniell-ion" cx="160" cy="30" r="18" />
      <text class="daniell-fett" x="160" y="35">M</text>
      <text x="160" y="66">{{ worte.motor }}</text>
      <g v-for="(p, i) in ELEKTRONEN" :key="i">
        <path class="daniell-pfeil" :d="spitze(p.x0, p.x1, p.y)" />
        <text class="daniell-fett" :x="(p.x0 + p.x1) / 2" :y="p.y - 6">{{ p.teilchen }}</text>
      </g>
      <text class="daniell-links daniell-fett" x="50" y="86">{{ worte.zink }}</text>
      <text class="daniell-rechts daniell-fett" x="270" y="86">{{ worte.kupfer }}</text>

      <path v-for="(p, i) in WANDERUNG" :key="i" class="daniell-pfeil" :d="spitze(p.x0, p.x1, p.y)" />
      <g v-for="(ion, i) in IONEN" :key="i">
        <ellipse
          class="daniell-ion"
          :class="{ 'daniell-anion': ion.formel.endsWith('⁻') }"
          :cx="ion.x"
          :cy="ion.y"
          rx="27"
          ry="14"
        />
        <text :x="ion.x" :y="ion.y + 5">{{ ion.formel }}</text>
      </g>

      <text x="80" y="266">{{ worte.zinkloesung }}</text>
      <text x="240" y="266">{{ worte.kupferloesung }}</text>
      <text x="160" y="284">{{ worte.trennwand }}</text>
      <text class="daniell-fett" x="80" y="306">{{ worte.anode }}</text>
      <text x="80" y="323">{{ worte.oxidation }}</text>
      <text class="daniell-fett" x="240" y="306">{{ worte.kathode }}</text>
      <text x="240" y="323">{{ worte.reduktion }}</text>
    </svg>
    <span class="daniell-ebene daniell-ebene-formel">{{ worte.formel }}</span>
    <dl class="daniell-gleichungen">
      <div>
        <dt>{{ worte.anode }}</dt>
        <dd>{{ ANODE }}</dd>
      </div>
      <div>
        <dt>{{ worte.kathode }}</dt>
        <dd>{{ KATHODE }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.daniell {
  --teilchen: #1d4ed8;
  --teilchen-bg: #dbeafe;
  --formel: #7e22ce;
  --formel-bg: #f3e8ff;
  --zink: #9ca3af;
  --kupfer: #c2703d;
  --kupferloesung: #bfdbfe;
  color: var(--page-text);
}
@media (prefers-color-scheme: dark) {
  .daniell {
    --teilchen: #93c5fd;
    --teilchen-bg: #1e3a8a;
    --formel: #d8b4fe;
    --formel-bg: #3b0764;
    --zink: #6b7280;
    --kupfer: #b45f2e;
    --kupferloesung: #1e3a5f;
  }
}
.daniell-ebene {
  display: inline-block;
  padding: 0 0.6rem;
  border: 2px solid currentcolor;
  border-radius: 1rem;
  font-size: 0.85rem;
  font-weight: 700;
}
.daniell-ebene-teilchen {
  color: var(--teilchen);
  background: var(--teilchen-bg);
}
.daniell-ebene-formel {
  color: var(--formel);
  background: var(--formel-bg);
}
.daniell-bild {
  display: block;
  width: 100%;
  max-width: 28rem;
  height: auto;
  margin: 0.5rem auto;
}
.daniell-bild text {
  fill: var(--page-text);
  font-size: 13px;
  text-anchor: middle;
}
.daniell-bild .daniell-links {
  text-anchor: start;
}
.daniell-bild .daniell-rechts {
  text-anchor: end;
}
.daniell-bild .daniell-fett {
  font-weight: 700;
}
.daniell-linie {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
.daniell-pfeil {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 3;
}
.daniell-ion {
  fill: var(--page-background);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.daniell-anion {
  stroke-dasharray: 4 2;
}
.daniell-gleichungen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin: 0.35rem 0 0;
}
.daniell-gleichungen dt {
  font-size: 0.9rem;
  color: var(--page-muted);
}
.daniell-gleichungen dd {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}
.daniell-zinkloesung {
  fill: var(--page-surface);
}
.daniell-kupferloesung {
  fill: var(--kupferloesung);
}
.daniell-zink {
  fill: var(--zink);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.daniell-kupfer {
  fill: var(--kupfer);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.daniell-wand {
  fill: var(--page-background);
  stroke: var(--page-text);
  stroke-width: 1.5;
  stroke-dasharray: 6 4;
}
</style>
