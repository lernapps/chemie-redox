<script setup lang="ts">
// Vermutung vor einem Versuch: Die Wahl wird nur gemerkt, nie bewertet. Die Antwort gibt der Versuch auf der Seite.
import { ref, useId } from "vue";

defineProps<{
  frage: string;
  optionen: { text: string }[];
  worte: { merken: string; notiert: string };
}>();

const name = useId();
const wahl = ref<number>();
const gemerkt = ref(false);
</script>

<template>
  <form class="vermutung" @submit.prevent="gemerkt = wahl !== undefined">
    <fieldset>
      <legend>{{ frage }}</legend>
      <label v-for="(option, i) in optionen" :key="i">
        <input v-model="wahl" type="radio" :name="name" :value="i" @change="gemerkt = false" />
        <span>{{ option.text }}</span>
      </label>
    </fieldset>
    <button type="submit" :disabled="wahl === undefined">{{ worte.merken }}</button>
    <p role="status">{{ gemerkt ? worte.notiert : "" }}</p>
  </form>
</template>

<style scoped>
.vermutung {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0.75rem;
  color: var(--page-text);
}
.vermutung fieldset {
  margin: 0 0 0.5rem;
  padding: 0;
  border: 0;
}
.vermutung legend {
  font-weight: 700;
}
.vermutung label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
.vermutung button {
  min-height: 44px;
  padding: 0 1rem;
  border: 1px solid currentcolor;
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  font-weight: 700;
}
.vermutung button:disabled {
  color: var(--page-muted);
}
.vermutung p {
  margin: 0.5rem 0 0;
}
.vermutung p:empty {
  margin: 0;
}
</style>
