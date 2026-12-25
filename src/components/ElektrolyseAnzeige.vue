<script setup lang="ts">
// Elektrolyse von Zinkiodid-Lösung, selbst gezeichnet. Zeigt nur, ohne Mengen.
import { ANODE, ELEKTRONEN, IONEN, KATHODE, WANDERUNG, type Pfeil } from "./ElektrolyseAnzeige.ts";

type Worte = {
  teilchen: string;
  formel: string;
  quelle: string;
  graphit: string;
  loesung: string;
  zink: string;
  iod: string;
  anode: string;
  kathode: string;
  oxidation: string;
  reduktion: string;
};

defineProps<{ beschreibung: string; worte: Worte }>();

/** Linie mit Spitze, in jeder Richtung. */
const spitze = ({ x0, y0, x1, y1 }: Pfeil): string => {
  const winkel = Math.atan2(y1 - y0, x1 - x0);
  const ecke = (w: number): string =>
    `${Math.round(x1 - 10 * Math.cos(winkel + w))} ${Math.round(y1 - 10 * Math.sin(winkel + w))}`;
  return `M${x0} ${y0} L${x1} ${y1} M${ecke(0.6)} L${x1} ${y1} L${ecke(-0.6)}`;
};
</script>

<template>
  <div class="elektrolyse">
    <span class="elektrolyse-ebene elektrolyse-ebene-teilchen">{{ worte.teilchen }}</span>
    <svg class="elektrolyse-bild" viewBox="0 0 320 334" role="img" :aria-label="beschreibung">
      <rect class="elektrolyse-loesung" x="20" y="124" width="280" height="124" />
      <path class="elektrolyse-linie" d="M20 108 V248 H300 V108" />

      <path class="elektrolyse-linie" d="M102 30 H70 V96 M218 30 H250 V96" />
      <rect class="elektrolyse-ion" x="102" y="12" width="116" height="36" rx="6" />
      <text x="160" y="35">{{ worte.quelle }}</text>
      <text class="elektrolyse-fett elektrolyse-pol" x="88" y="22">−</text>
      <text class="elektrolyse-fett elektrolyse-pol" x="232" y="22">+</text>
      <g v-for="(p, i) in ELEKTRONEN" :key="i">
        <path class="elektrolyse-pfeil" :d="spitze(p)" />
        <text class="elektrolyse-fett" :x="i === 0 ? p.x0 - 16 : p.x0 + 16" y="67">{{ p.teilchen }}</text>
      </g>

      <rect class="elektrolyse-graphit" x="62" y="96" width="16" height="136" />
      <rect class="elektrolyse-graphit" x="242" y="96" width="16" height="136" />
      <text class="elektrolyse-links" x="84" y="102">{{ worte.graphit }}</text>
      <text class="elektrolyse-rechts" x="236" y="102">{{ worte.graphit }}</text>
      <path
        class="elektrolyse-zink"
        d="M62 152 L52 162 L60 172 L50 186 L60 198 L51 212 L60 222 L56 236 L70 240 L84 236 L80 222 L89 212 L80 198 L88 186 L80 172 L86 162 L78 152 Z"
      />
      <path
        class="elektrolyse-iod"
        d="M240 160 q-14 14 0 28 t0 30 t-4 24 M262 170 q14 14 0 28 t2 30 M250 232 q-10 6 -2 14 M276 186 q10 12 0 24 t2 22"
      />

      <path v-for="(p, i) in WANDERUNG" :key="i" class="elektrolyse-pfeil" :d="spitze(p)" />
      <g v-for="(ion, i) in IONEN" :key="i">
        <ellipse
          class="elektrolyse-ion"
          :class="{ 'elektrolyse-anion': ion.formel.endsWith('⁻') }"
          :cx="ion.x"
          :cy="ion.y"
          rx="20"
          ry="13"
        />
        <text :x="ion.x" :y="ion.y + 5">{{ ion.formel }}</text>
      </g>

      <text x="160" y="266">{{ worte.loesung }}</text>
      <text x="80" y="286">{{ worte.zink }}</text>
      <text x="240" y="286">{{ worte.iod }}</text>
      <text class="elektrolyse-fett" x="80" y="308">{{ worte.kathode }}</text>
      <text x="80" y="325">{{ worte.reduktion }}</text>
      <text class="elektrolyse-fett" x="240" y="308">{{ worte.anode }}</text>
      <text x="240" y="325">{{ worte.oxidation }}</text>
    </svg>
    <span class="elektrolyse-ebene elektrolyse-ebene-formel">{{ worte.formel }}</span>
    <dl class="elektrolyse-gleichungen">
      <div>
        <dt>{{ worte.kathode }}</dt>
        <dd>{{ KATHODE }}</dd>
      </div>
      <div>
        <dt>{{ worte.anode }}</dt>
        <dd>{{ ANODE }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.elektrolyse {
  --teilchen: #1d4ed8;
  --teilchen-bg: #dbeafe;
  --formel: #7e22ce;
  --formel-bg: #f3e8ff;
  --zink: #9ca3af;
  --iod: #92400e;
  color: var(--page-text);
}
@media (prefers-color-scheme: dark) {
  .elektrolyse {
    --teilchen: #93c5fd;
    --teilchen-bg: #1e3a8a;
    --formel: #d8b4fe;
    --formel-bg: #3b0764;
    --zink: #9ca3af;
    --iod: #e0903f;
  }
}
.elektrolyse-ebene {
  display: inline-block;
  padding: 0 0.6rem;
  border: 2px solid currentcolor;
  border-radius: 1rem;
  font-size: 0.85rem;
  font-weight: 700;
}
.elektrolyse-ebene-teilchen {
  color: var(--teilchen);
  background: var(--teilchen-bg);
}
.elektrolyse-ebene-formel {
  color: var(--formel);
  background: var(--formel-bg);
}
.elektrolyse-bild {
  display: block;
  width: 100%;
  max-width: 28rem;
  height: auto;
  margin: 0.5rem auto;
}
.elektrolyse-bild text {
  fill: var(--page-text);
  font-size: 13px;
  text-anchor: middle;
}
.elektrolyse-bild .elektrolyse-links {
  text-anchor: start;
}
.elektrolyse-bild .elektrolyse-rechts {
  text-anchor: end;
}
.elektrolyse-bild .elektrolyse-fett {
  font-weight: 700;
}
.elektrolyse-linie {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
.elektrolyse-pfeil {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 3;
}
.elektrolyse-ion {
  fill: var(--page-background);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.elektrolyse-anion {
  stroke-dasharray: 4 2;
}
.elektrolyse-gleichungen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin: 0.35rem 0 0;
}
.elektrolyse-gleichungen dt {
  font-size: 0.9rem;
  color: var(--page-muted);
}
.elektrolyse-gleichungen dd {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}
.elektrolyse-bild .elektrolyse-pol {
  font-size: 20px;
}
.elektrolyse-loesung {
  fill: var(--page-surface);
}
.elektrolyse-graphit {
  fill: var(--page-muted);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.elektrolyse-zink {
  fill: var(--zink);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.elektrolyse-iod {
  fill: none;
  stroke: var(--iod);
  stroke-width: 6;
  stroke-linecap: round;
}
</style>
