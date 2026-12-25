# `ElektrolyseAnzeige`

Elektrolyse von Zinkiodid-Lösung als eigenes Bild: Spannungsquelle, Graphitstäbe, Zink-Belag, Iod-Schlieren, Wege der Ionen und Elektronen, darunter die Teilgleichungen. Zeigt nur, ohne Mengen und ohne Anleitung (Regeln §5). Das Bild verrät die Produkte: Die Vorhersage steht davor.

## Props

Alle Texte sind je Sprache `{ de, en }`. Die Formeln im Bild und in den Teilgleichungen stehen fest in `ElektrolyseAnzeige.ts`.

| Prop | Bedeutung |
|---|---|
| `beschreibung` | Was zu sehen ist, für Screenreader (das Bild ist `role="img"`); sagt alles, was das Bild zeigt |
| `worte` | Beschriftungen: `{ teilchen, formel, quelle, graphit, loesung, zink, iod, anode, kathode, oxidation, reduktion }` |

Die Seite sagt: Bei der Elektrolyse ist die Anode der Pluspol. Die Ionen stehen für sehr viele.

## Beispiel

`nojs` ist Pflicht.

```yaml
- type: vue-component
  component: ElektrolyseAnzeige
  props:
    beschreibung:
      de: "Zwei Graphitstäbe stehen in Zinkiodid-Lösung und sind mit einer Spannungsquelle verbunden. Am Stab am Minuspol liegt grauer Zink-Belag, am Stab am Pluspol ziehen braune Iod-Schlieren. Zink-Ionen wandern zum Minuspol, Iodid-Ionen zum Pluspol. Elektronen fließen von der Quelle zum linken Stab und vom rechten Stab zur Quelle."
      en: "Two graphite rods stand in zinc iodide solution and are connected to a voltage source. The rod at the negative terminal has a grey zinc coating, brown streaks of iodine drift from the rod at the positive terminal. Zinc ions move to the negative terminal, iodide ions to the positive one. Electrons flow from the source to the left rod and from the right rod to the source."
    worte:
      teilchen: { de: Teilchen, en: Particles }
      formel: { de: Formel, en: Formula }
      quelle: { de: Spannungsquelle, en: voltage source }
      graphit: { de: Graphit, en: graphite }
      loesung: { de: Zinkiodid-Lösung, en: zinc iodide solution }
      zink: { de: Zink (grau), en: zinc (grey) }
      iod: { de: Iod (braun), en: iodine (brown) }
      anode: { de: Anode (+), en: anode (+) }
      kathode: { de: Kathode (−), en: cathode (−) }
      oxidation: { de: Oxidation, en: oxidation }
      reduktion: { de: Reduktion, en: reduction }
  nojs:
    de: "Zwei Graphitstäbe stehen in Zinkiodid-Lösung und sind mit einer Spannungsquelle verbunden. Am Stab am Minuspol liegt grauer Zink-Belag, am Stab am Pluspol ziehen braune Iod-Schlieren. Zink-Ionen wandern zum Minuspol, Iodid-Ionen zum Pluspol. Elektronen fließen von der Quelle zum linken Stab und vom rechten Stab zur Quelle. Kathode (Minuspol): Zn²⁺ + 2 e⁻ → Zn. Anode (Pluspol): 2 I⁻ → I₂ + 2 e⁻."
    en: "Two graphite rods stand in zinc iodide solution and are connected to a voltage source. The rod at the negative terminal has a grey zinc coating, brown streaks of iodine drift from the rod at the positive terminal. Zinc ions move to the negative terminal, iodide ions to the positive one. Electrons flow from the source to the left rod and from the right rod to the source. Cathode (negative): Zn²⁺ + 2 e⁻ → Zn. Anode (positive): 2 I⁻ → I₂ + 2 e⁻."
```
