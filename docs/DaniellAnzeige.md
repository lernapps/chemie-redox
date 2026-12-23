# `DaniellAnzeige`

Daniell-Element als eigenes Bild: zwei Halbzellen, Diaphragma, Draht mit Voltmeter, Ionen, Elektronenweg, darunter die Teilgleichungen. Zeigt nur; geübt wird mit den Blöcken der Plattform. Das Bild verrät Pole, Vorgänge und Richtungen: Fragen danach stehen davor.

## Props

Alle Texte sind je Sprache `{ de, en }`. Die Formeln im Bild und in den Teilgleichungen stehen fest in `DaniellAnzeige.ts`.

| Prop | Bedeutung |
|---|---|
| `beschreibung` | Was zu sehen ist, für Screenreader (das Bild ist `role="img"`); sagt alles, was das Bild zeigt |
| `spannung` | Anzeige am Voltmeter, mit Dezimalzeichen der Sprache (1,1 V bei 1 mol/L, lernhelfer) |
| `worte` | Beschriftungen: `{ teilchen, formel, zink, kupfer, zinkloesung, kupferloesung, trennwand, anode, kathode, oxidation, reduktion }` |

Kurze Wörter nehmen: `zinkloesung` und `kupferloesung` stehen nebeneinander, je etwa 20 Zeichen haben Platz. Die Seite sagt: Im galvanischen Element ist die Anode der Minuspol. Durch die Trennwand zeigt nur ein Pfeil: Sulfat-Ionen zum Zink (Test). Die Ionen stehen für sehr viele.

## Beispiel

`nojs` ist Pflicht.

```yaml
- type: vue-component
  component: DaniellAnzeige
  props:
    beschreibung:
      de: "Links steht ein Zinkblech in Zinksulfat-Lösung, rechts ein Kupferblech in Kupfersulfat-Lösung, dazwischen eine Trennwand. Ein Draht mit Voltmeter verbindet die Bleche; es zeigt etwa 1,1 V. Elektronen fließen durch den Draht vom Zink zum Kupfer. Sulfat-Ionen wandern durch die Trennwand zum Zink."
      en: "On the left a zinc sheet stands in zinc sulfate solution, on the right a copper sheet in copper sulfate solution, with a porous wall between them. A wire with a voltmeter connects the sheets; it reads about 1.1 V. Electrons flow through the wire from zinc to copper. Sulfate ions move through the wall towards the zinc."
    spannung: { de: "etwa 1,1 V", en: "about 1.1 V" }
    worte:
      teilchen: { de: Teilchen, en: Particles }
      formel: { de: Formel, en: Formula }
      zink: { de: Zink, en: Zinc }
      kupfer: { de: Kupfer, en: Copper }
      zinkloesung: { de: Zinksulfat-Lösung, en: zinc sulfate }
      kupferloesung: { de: Kupfersulfat-Lösung, en: copper sulfate }
      trennwand: { de: Diaphragma, en: porous wall }
      anode: { de: Anode (−), en: anode (−) }
      kathode: { de: Kathode (+), en: cathode (+) }
      oxidation: { de: Oxidation, en: oxidation }
      reduktion: { de: Reduktion, en: reduction }
  nojs:
    de: "Links steht ein Zinkblech in Zinksulfat-Lösung, rechts ein Kupferblech in Kupfersulfat-Lösung, dazwischen eine Trennwand. Ein Draht mit Voltmeter verbindet die Bleche; es zeigt etwa 1,1 V. Elektronen fließen durch den Draht vom Zink zum Kupfer. Sulfat-Ionen wandern durch die Trennwand zum Zink. Am Zink (Anode, Minuspol): Zn → Zn²⁺ + 2 e⁻. Am Kupfer (Kathode, Pluspol): Cu²⁺ + 2 e⁻ → Cu."
    en: "On the left a zinc sheet stands in zinc sulfate solution, on the right a copper sheet in copper sulfate solution, with a porous wall between them. A wire with a voltmeter connects the sheets; it reads about 1.1 V. Electrons flow through the wire from zinc to copper. Sulfate ions move through the wall towards the zinc. At the zinc (anode, negative): Zn → Zn²⁺ + 2 e⁻. At the copper (cathode, positive): Cu²⁺ + 2 e⁻ → Cu."
```
