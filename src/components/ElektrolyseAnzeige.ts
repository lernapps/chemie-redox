// Elektrolyse von Zinkiodid: was das Bild an Ionen, Pfeilen und Teilgleichungen zeigt. Ohne Mengen.

export type Ion = { formel: string; x: number; y: number };

/** Ein Pfeil läuft gerade; (x0, y0) ist der Anfang, (x1, y1) die Spitze. */
export type Pfeil = { teilchen: string; x0: number; y0: number; x1: number; y1: number };

/** Ein Zink-Ion je zwei Iodid-Ionen: die Lösung ist ungeladen. */
export const IONEN: Ion[] = [
  { formel: "Zn²⁺", x: 142, y: 156 },
  { formel: "I⁻", x: 178, y: 188 },
  { formel: "I⁻", x: 178, y: 218 },
];

/** In der Lösung: Kationen zum Minuspol (links), Anionen zum Pluspol (rechts). */
export const WANDERUNG: Pfeil[] = [
  { teilchen: "Zn²⁺", x0: 118, y0: 156, x1: 92, y1: 156 },
  { teilchen: "I⁻", x0: 200, y0: 188, x1: 226, y1: 188 },
  { teilchen: "I⁻", x0: 200, y0: 218, x1: 226, y1: 218 },
];

/** Am Draht: Die Quelle drückt Elektronen zur Kathode und zieht sie von der Anode ab. */
export const ELEKTRONEN: Pfeil[] = [
  { teilchen: "e⁻", x0: 56, y0: 42, x1: 56, y1: 82 },
  { teilchen: "e⁻", x0: 264, y0: 82, x1: 264, y1: 42 },
];

export const KATHODE = "Zn²⁺ + 2 e⁻ → Zn";
export const ANODE = "2 I⁻ → I₂ + 2 e⁻";
