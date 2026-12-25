<script setup lang="ts">
// Versuche (Bild und Ergebnistabelle) erst auf Knopfdruck: Was die Vermutung darüber auflöst, steht nicht schon beim Lesen der Frage da.
import { useSchranke } from "./Schranke.ts";

const props = defineProps<{
  knopf: string;
  satz: string;
  alt: string;
  bildzeile: string;
  titel: string;
  kopf: string[];
  zeilen: { versuch: string; ergebnis: string }[];
  nachsatz: string;
}>();
const { offen } = useSchranke(props.knopf);
</script>

<template>
  <div ref="wurzel" class="aufdecken schranke">
    <button type="button" :aria-expanded="offen" @click="offen = !offen">{{ knopf }}</button>
    <div role="status">
      <template v-if="offen">
        <p>{{ satz }}</p>
        <figure>
          <svg viewBox="0 0 340 218" role="img" :aria-label="alt">
            <rect width="340" height="218" rx="8" fill="#ffffff" />
            <path d="M95 30H245L215 100H125Z" fill="#cbd5e1" stroke="#334155" stroke-width="3" />
            <path d="M109 62H231L215 98H125Z" fill="#ea580c" />
            <ellipse cx="170" cy="80" rx="30" ry="10" fill="#fde047" />
            <text x="170" y="22" font-family="system-ui,sans-serif" text-anchor="middle" fill="#0f172a" font-size="16">
              Al + Fe₂O₃
            </text>
            <rect x="164" y="100" width="12" height="72" fill="#f59e0b" />
            <rect x="30" y="150" width="124" height="20" fill="#64748b" stroke="#1e293b" stroke-width="2" />
            <rect x="30" y="170" width="124" height="22" fill="#94a3b8" stroke="#1e293b" stroke-width="2" />
            <rect x="30" y="192" width="124" height="12" fill="#64748b" stroke="#1e293b" stroke-width="2" />
            <rect x="186" y="150" width="124" height="20" fill="#64748b" stroke="#1e293b" stroke-width="2" />
            <rect x="186" y="170" width="124" height="22" fill="#94a3b8" stroke="#1e293b" stroke-width="2" />
            <rect x="186" y="192" width="124" height="12" fill="#64748b" stroke="#1e293b" stroke-width="2" />
            <rect x="154" y="150" width="32" height="54" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
            <text x="170" y="184" font-family="system-ui,sans-serif" text-anchor="middle" fill="#0f172a" font-size="16">
              Fe
            </text>
          </svg>
          <figcaption>{{ bildzeile }}</figcaption>
        </figure>
        <table>
          <caption>
            {{
              titel
            }}
          </caption>
          <thead>
            <tr>
              <th v-for="k in kopf" :key="k" scope="col">{{ k }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="z in zeilen" :key="z.versuch">
              <td>{{ z.versuch }}</td>
              <td>{{ z.ergebnis }}</td>
            </tr>
          </tbody>
        </table>
        <p>{{ nachsatz }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.aufdecken {
  color: var(--page-text);
}
.aufdecken figure {
  margin: 0.5rem 0;
}
.aufdecken svg {
  display: block;
  width: 100%;
  max-width: 28rem;
  height: auto;
  margin: 0 auto;
}
.aufdecken table {
  width: 100%;
  border-collapse: collapse;
}
.aufdecken th,
.aufdecken td {
  padding: 0.4rem;
  border: 1px solid var(--page-border);
  text-align: left;
}
.aufdecken caption {
  text-align: left;
}
.aufdecken figcaption {
  font-size: 0.9rem;
}
</style>

<style>
.schranke-zu,
.schranke-insel > :not(.explainer-island),
.schranke-insel .explainer-island > :not(.schranke-hinweis) {
  display: none !important;
}
.schranke button,
.schranke-hinweis button {
  min-height: 44px;
  padding: 0 1rem;
  border: 1px solid currentcolor;
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  font-weight: 700;
}
</style>
