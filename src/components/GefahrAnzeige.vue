<script setup lang="ts">
// Gefahren eines nur gezeigten Versuchs: Schutzbrille, je Stoff ein Satz und die Gefahrenzeichen mit Wort.
// Die Zeichen kommen aus VersuchZeichen.ts, GHS08 aus GefahrZeichen.ts.
import { ghs08 } from "./GefahrZeichen.ts";
import { zeichen } from "./VersuchZeichen.ts";

type Worte = { schutzbrille: string; ghs07: string; ghs08?: string; ghs09: string; hinweis: string };

defineProps<{ stoffe: { zeichen: ("ghs07" | "ghs08" | "ghs09")[]; text: string }[]; worte: Worte }>();

const alle = { ...zeichen, ghs08 };
</script>

<template>
  <div class="gefahr">
    <p class="gefahr-zeile">
      <svg :viewBox="alle.schutzbrille.box" width="44" height="44" aria-hidden="true">
        <path v-for="(p, i) in alle.schutzbrille.pfade" :key="i" :d="p.d" :fill="p.fill" :fill-rule="p.rule" />
      </svg>
      <span>{{ worte.schutzbrille }}</span>
    </p>
    <div v-for="(stoff, s) in stoffe" :key="s">
      <p>{{ stoff.text }}</p>
      <ul>
        <li v-for="z in stoff.zeichen" :key="z">
          <svg :viewBox="alle[z].box" width="44" height="44" aria-hidden="true">
            <path
              v-for="(p, i) in alle[z].pfade"
              :key="i"
              :d="p.d"
              :fill="p.fill"
              :fill-rule="p.rule"
              :transform="p.transform"
              :stroke="p.stroke"
              :stroke-width="p.width"
            />
          </svg>
          <span>{{ worte[z] }}</span>
        </li>
      </ul>
    </div>
    <p>{{ worte.hinweis }}</p>
  </div>
</template>

<style scoped>
.gefahr {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0.75rem;
  color: var(--page-text);
}
.gefahr p {
  margin: 0.25rem 0;
}
.gefahr .gefahr-zeile {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}
.gefahr ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0.25rem 0 0.75rem;
  padding: 0;
  list-style: none;
  font-size: 0.9rem;
}
.gefahr li {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
}
</style>
