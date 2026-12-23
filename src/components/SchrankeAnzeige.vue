<script setup lang="ts">
// Knopf hinter einer Vermutung: Alles, was danach auf der Seite steht, erscheint erst mit ihm (Schranke.ts).
import { useSchranke } from "./Schranke.ts";

const props = defineProps<{ knopf: string }>();
const { offen } = useSchranke(props.knopf);
</script>

<template>
  <div ref="wurzel" class="schranke">
    <button type="button" :aria-expanded="offen" @click="offen = !offen">{{ knopf }}</button>
  </div>
</template>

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
