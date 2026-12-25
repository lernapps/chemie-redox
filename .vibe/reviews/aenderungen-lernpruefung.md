# Änderungen nach der Lernprüfung

Zu `.vibe/lernpruefung.md`. Je Fund: geändert oder nicht, mit Stelle. Die Nachprüfung der behobenen Stellen durch einen
neuen Prüfer (Regeln, Nachtrag 3) steht noch aus.

## Muss vor dem Merge

**1 `schmelze-produkte`: geändert.**
- `src/elektronen/elektrolyse.yaml`: Kasten „Beispiel: Wie viel Chlor entsteht?“ (Magnesiumchlorid, drei Zeilen, dazu
  O²⁻ gibt 2 e⁻) vor den Übungen; `steps`, neuer Tipp und drei Fehlermeldungen im Generator.
- `src/data/schmelzen.yaml`: Lanthan- und Cerchlorid gestrichen. Nach O₂ wird nicht mehr gefragt: Bei Aluminiumoxid nach
  O²⁻-Ionen, denn der Sauerstoff reagiert am Graphit weiter. Die 30-%-Grenze hält die Art der Frage (Moleküle oder
  Ionen).
- Abweichung vom Vorschlag: kein Aluminiumchlorid. Ob seine Schmelze sich so elektrolysieren lässt, ist hier nicht
  belegt.

**2 `atome-fuer-ionen`: geändert.**
- `src/elektronen/elektronenuebergang.yaml`: Kasten „Beispiel: Elektronen abzählen“ mit Gleichung, `steps`.
- Beispiel ist Zink in Silbernitrat-Lösung statt Kupfer: Das Kupfer-Beispiel hätte `kupfer-in-silberloesung` gelöst.
- Nicht geändert: In einem Viertel der Aufgaben haben beide Ionen dieselbe Ladung. Das bleibt, weil man dafür die
  Ladungen vergleichen muss; der Test hält jeden festen Faktor unter 30 %.

**3 Triviale Einstiege: geändert.**
- Abschnittstitel „Ein Nagel im blauen Glas“ und „Das Salz ist da, das Metall fehlt“; auch die beiden `description`
  nennen die Antwort nicht mehr.
- `elektrolyse.yaml`: Einstiegssatz („wie man die Reaktion umkehrt“), neue Option „Das Wasser verdampfen lassen“ (statt
  „erhitzen“: dazu fehlt ein Beleg).
- `galvanisches-element.yaml`: Schlusssatz ohne „Strom hineinstecken“.

**4 `chrom-einordnen`: geändert.**
- Neue id `wo-steht-chrom`; die Startfolge hängt an der id. Im Browser: Eisen, Silber, Chrom, Kupfer, Aluminium, in
  der Selbsteinschätzung neu gemischt. Die Redoxreihe liegt als Bild bei der Aufgabe.
- Kein sechstes Metall: Ob Chrom Zinkoxid den Sauerstoff nicht wegnimmt, ist nicht belegt und thermodynamisch
  zweifelhaft.

## Kann später

**5 Reihe wird nur gezeigt: geändert.** `edle-und-unedle-metalle.yaml`: Übung `reihe-bauen` (Zink, Eisen, Kupfer aus
der Tabelle) vor dem Bild; ein Satz, dass Magnesium und Gold weitere Versuche brauchen.

**6 Edel oder unedel nie abgefragt: geändert.** Neue Übung `edel-oder-unedel` mit dem Alufolien-Irrtum. Nicht geändert:
Warum die Grenze zwischen Eisen und Kupfer liegt, sagt die Seite nicht; die übliche Begründung (Wasserstoff in der
Spannungsreihe) ist neuer Stoff ohne Platz auf der Seite.

**7 `oxide-zaehlen`: geändert.** Steht vor `hochofen-aufgaben`; Meldungen für eins zu viel und eins zu wenig; `steps`.

**8 Zwei Themen auf einer Seite: geändert.** Eigener Abschnitt „So gewinnt man Eisen“ (id `hochofen`), keine neue Seite.

**9 Wiederholungen: geändert.** Beide `das-brauchst-du.yaml`: je Voraussetzung ein Beispiel.

**10 Sprache: geändert.**
- Definition „Edles Metall“; Erklärung zu `magnesium-wasserdampf`.
- Reduktionsmittel und Oxidationsmittel als eigene Glossarbegriffe mit Begründung.
- Pole, Anode und Kathode (vor dem Bild), „porös“, „Netzgerät“ als Spannungsquelle.
- „Wasserlebewesen“ überall; „Kochsalz (Natriumchlorid)“; „not obtained“; „zinc/copper sulfate solution“ im Bild.

**11 Bild der Reihe: teilweise.** Marke „Stoff“, Aufgabe nennt „im Bild der Reihe links“. Nicht geändert: keine Namen
unter den Symbolen, das SVG bräuchte je Sprache eine Fassung; die Namen stehen in der Bildzeile.

**12 Selbsteinschätzung: geändert.** `sauerstoff/chapter.yaml`: `welche-paare` (mit Bild der Reihe),
`hochofen-aufgaben`, `wo-steht-chrom` (mit Bild). `elektronen/chapter.yaml`: `weg-elektron` vor `zelle-beschriften`.

**13 Pfeil in C-06 vor der Frage: geändert.** `src/components/UebergabeAnzeige.vue`: Der Pfeil ist bei „vorher“
unsichtbar. Gilt nur für diese App; Kopien in anderen Apps sind unverändert.

**14 Marke „(am falschen Platz)“, Rückmeldung bei `multiple-choice`: nicht geändert.** Verhalten der Plattform; in den
PR.

## Geprüft

- `npx vp check`, `npx vp test run` (54), `npx --no -- lernapps check` (besteht; zwei Hinweise `explainer-text-load` zu
  Textblöcken in Folge in `elektronenuebergang` und `galvanisches-element`, beide gab es vorher, die erste ist um einen Block länger).
- e2e (108 bestanden, 8 übersprungen), mit dem vorhandenen Chromium über eine vorübergehende Konfiguration, weil die von
  Playwright erwartete Fassung fehlt.
- Browser bei 360 px: geänderte Seiten de und en ohne Querscrollen; Generator mit Lösungsweg, Startfolgen, Pfeil und
  Selbsteinschätzung Kapitel 1 (de) angesehen. Nicht jede neue Übung im Browser gelöst.
