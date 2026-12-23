// Daniell-Element: was das Bild an Ionen, Pfeilen und Teilgleichungen zeigt. Für Bild und Test.

export type Ion = { formel: string; x: number; y: number };

/** Ein Pfeil läuft waagrecht; x0 ist der Anfang, x1 die Spitze. */
export type Pfeil = { teilchen: string; x0: number; x1: number; y: number };

/** Lage der Trennwand: links steht Zink, rechts Kupfer. */
export const WAND = 160;

export const IONEN: Ion[] = [
  { formel: "Zn²⁺", x: 98, y: 156 },
  { formel: "SO₄²⁻", x: 98, y: 206 },
  { formel: "Cu²⁺", x: 222, y: 156 },
  { formel: "SO₄²⁻", x: 222, y: 206 },
];

/** Durch die Trennwand: nur Sulfat-Ionen, zum Zink. Kein Pfeil zeigt Kupfer-Ionen in diese Richtung. */
export const WANDERUNG: Pfeil[] = [{ teilchen: "SO₄²⁻", x0: 189, x1: 131, y: 206 }];

/** Im Draht: Elektronen vom Zink zum Kupfer. */
export const ELEKTRONEN: Pfeil[] = [
  { teilchen: "e⁻", x0: 78, x1: 122, y: 18 },
  { teilchen: "e⁻", x0: 198, x1: 242, y: 18 },
];

export const ANODE = "Zn → Zn²⁺ + 2 e⁻";
export const KATHODE = "Cu²⁺ + 2 e⁻ → Cu";
