<script setup lang="ts">
// Tabelle als Komponente: für Tabellen, die eine Vermutung auflösen und hinter einer Schranke stehen (Schranke.ts).
defineProps<{ titel: string; kopf: string[]; zeilen: string[][] }>();
</script>

<template>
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
      <tr v-for="(zeile, i) in zeilen" :key="i">
        <td v-for="(zelle, j) in zeile" :key="j">{{ zelle }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  color: var(--page-text);
  overflow-wrap: anywhere;
  hyphens: auto;
}
th,
td {
  padding: 0.4rem;
  border: 1px solid var(--page-border);
  text-align: left;
  vertical-align: top;
}
caption {
  text-align: left;
  font-weight: 700;
}
</style>
