<script setup lang="ts">
// Erklärung, die die Vermutung auflöst: erst da, wenn die Versuche aufgedeckt sind (siehe VersuchAufdecken).
import { versucheOffen } from "./NachVersuch.ts";

defineProps<{ text: string; vorher: string }>();
</script>

<template>
  <div role="status">
    <p>{{ versucheOffen ? text : vorher }}</p>
  </div>
</template>

<style scoped>
div {
  color: var(--page-text);
}
</style>
