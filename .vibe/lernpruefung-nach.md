# Nachprüfung Lernbarkeit: nur die behobenen Stellen (lernapps/apps#425)

Stand `855087a` (Branch `work`), geprüft am 2026-12-23 von einem Agenten, der weder gebaut noch behoben hat. Nichts
geändert, nichts committet. Grundlage: `.vibe/lernpruefung.md` (erste Prüfung) und
`.vibe/reviews/aenderungen-lernpruefung.md`.

Vorgehen: App mit `npm run dev` gestartet (eigener Port 5200, danach beendet), im Browser bei 360 px über ein
Playwright-Skript mit dem vorhandenen Chrome bedient. Jede geänderte Übung auf Deutsch und Englisch gelöst: richtig, und
mit jeder falschen Option oder mehreren falschen Zahlen. Generatoren: `schmelze-produkte` 8 Aufgaben de und 5 en,
`atome-fuer-ionen` 7 de und 4 en, `oxide-zaehlen` 6 de. Danach den Diff `81c6058..855087a` gelesen.

## Urteil

**Die vier Funde „muss vor dem Merge“ der ersten Prüfung sind behoben.** Die neuen Aussagen sind fachlich richtig, mit
einer Ausnahme (Fund N1). Die Behebung hat zwei kleine neue Mängel gebracht, beide mit einer Zeile zu beheben.

| Fund der ersten Prüfung | Stand | Beleg im Browser |
|---|---|---|
| 1 `schmelze-produkte` | behoben | Kasten „Beispiel: Wie viel Chlor entsteht?“ steht direkt vor „Jetzt du“ (de, en). Nur noch Kaliumbromid, Kochsalz (Natriumchlorid), Magnesium- und Calciumchlorid, Aluminiumoxid; kein Lanthan, kein Cer. Bei Aluminiumoxid fragt die Aufgabe nach O²⁻-Ionen, nicht mehr nach O₂. „Lösung“ zeigt drei Schritte (etwa „12 · 3 : 2 = 18“). Drei Fehler haben eigene Meldungen (Zahl der Elektronen, gleich viele wie Atome, Verhältnis umgedreht); der Verweis „Lies … auf dieser Seite nach“ trifft jetzt auf das Beispiel. Tipp verweist auf das Beispiel. |
| 2 `atome-fuer-ionen` | behoben | Kasten „Beispiel: Elektronen abzählen“ (Zink in Silbernitrat-Lösung, 5 Zn → 10 Ag) mit Gleichung Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag vor den Übungen (de, en). „Lösung“ zeigt drei Schritte. Meldungen für gleiche Zahl, Zahl der Elektronen und umgedrehtes Verhältnis kommen. |
| 3 triviale Einstiege | behoben | Titel „Ein Nagel im blauen Glas“ / „A nail in a blue glass“ und „Das Salz ist da, das Metall fehlt“ / „The salt is there, the metal is missing“, auch im Inhaltsverzeichnis der Seite. Einstiegssatz „wie man die Reaktion umkehrt“. Schluss der Seite davor: „Geht die Reaktion auch andersherum?“. `rueckwaerts-vermuten` hat vier Optionen, jede falsche eine eigene, richtige Meldung. Nichts über der Aufgabe nennt mehr die Antwort. Einstufung jetzt: leicht, nicht trivial. |
| 4 Schlussaufgabe Chrom | behoben | `wo-steht-chrom` startet de und en mit Eisen, Silber, Chrom, Kupfer, Aluminium; in der Selbsteinschätzung mit Kupfer, Silber, Eisen, Chrom, Aluminium. Chrom steht in beiden falsch. Wer nur Eisen, Kupfer, Silber nach dem Bild ordnet und Chrom falsch setzt, bekommt „Am richtigen Platz: 3 von 5“ und den Hinweis „Lies jeden Versuch als ‚A steht vor B‘“. Das Bild der Reihe liegt bei der Aufgabe. Einstufung jetzt: schwer; Kapitel 1 hat einen schwierigen Schluss. |

Auch die Punkte unter „kann später“ der ersten Prüfung, die als geändert gemeldet sind, stimmen im Browser: `reihe-bauen`
und `edel-oder-unedel` sind da und lösbar (de, en); `oxide-zaehlen` steht vor `hochofen-aufgaben`; eigener Abschnitt „So
gewinnt man Eisen“; Beispiele auf beiden Wiederholungsseiten; Reduktions- und Oxidationsmittel einzeln im Glossar;
„Wasserlebewesen“; „obtained“; Bild der Reihe mit Marke „Stoff“; Selbsteinschätzung Kapitel 1 mit `welche-paare` und
`wo-steht-chrom` samt Bild, Kapitel 2 mit `weg-elektron` vor `zelle-beschriften`. Der Pfeil der Übergabe-Anzeige ist bei
„vorher“ unsichtbar und erscheint bei „Übergabe“ (beide Seiten, de und en). Kein Querscrollen bei 360 px auf den
geänderten Seiten.

## Neue Funde: muss vor dem Merge

Beide sind klein. Sie stehen hier, weil der eine eine falsche Fachaussage ist und der andere eine ausdrückliche Regel
bricht (Regeln §4: „Rückmeldungen nennen Fehler und Weg, nie das Ergebnis, auch nicht verdeckt“).

**N1. „Pole“ sind falsch erklärt.**
- Datei: `src/elektronen/galvanisches-element.yaml`, Abschnitt `einstieg`, erster Text (de und en).
- Beleg: „… verbindet beide mit einem Voltmeter, einem Messgerät für Spannung (in Volt, V). Seine Anschlüsse heißen
  **Pole**.“ / „Its connections are called **terminals**.“ Pole hat die Spannungsquelle, hier also das Zinkblech und das
  Kupferblech, nicht das Messgerät. Zwei Absätze später heißt es richtig „Hier ist Zink der Minuspol (Anode), Kupfer der
  Pluspol (Kathode)“, und die Definition der Spannung spricht von „einem Pol zum anderen“. Ein Kind, das dem ersten Satz
  glaubt, sucht die Pole am Voltmeter.
- Vorschlag: „Die beiden Bleche sind die **Pole**: An ihnen nimmt man die Spannung ab.“ / „The two sheets are the
  **terminals**: the voltage is picked up there.“

**N2. `oxide-zaehlen`: Die zwei neuen Meldungen verraten das Ergebnis.**
- Datei: `src/sauerstoff/edle-und-unedle-metalle.yaml`, Block `oxide-zaehlen`, die beiden neuen `mistakes`.
- Beleg: Aufgabe „Magnesium mit Zinkoxid, Eisenoxid und Silberoxid“, Eingabe 4: „Eines zu viel: Prüfe jedes Oxid
  einzeln.“ Die Antwort ist damit 3. Ebenso „Eines fehlt“. Bei Silber (Antwort 0) sagt „Eines zu viel“ auf die Eingabe 1
  die Lösung sofort.
- Vorschlag: eine Meldung für beide Fälle ohne Richtung: „Knapp daneben. Prüfe jedes Oxid einzeln: Steht das Metall im
  Oxid rechts von {{m.name}}?“

## Neue Funde: kann später

**N3. Beispiel zur Schmelze: der Schlusssatz hängt in der Luft.** `src/elektronen/elektrolyse.yaml`, Kasten „Beispiel:
Wie viel Chlor entsteht?“. „Ein O²⁻-Ion gibt 2 e⁻ ab, und aus zweien wird ein O₂.“ „Zweien“ kann Elektronen oder Ionen
meinen. Nach O₂ fragt keine Aufgabe mehr, und der Absatz direkt darüber sagt, dass der Sauerstoff am Graphit gleich
weiterreagiert. Fachlich ist der Satz richtig. Vorschlag: „Bei Aluminiumoxid gibt jedes O²⁻-Ion 2 e⁻ ab.“

**N4. In einem Viertel der Aufgaben von `schmelze-produkte` ist die Antwort die gegebene Zahl.** `src/data/schmelzen.yaml`:
Kochsalz mit Cl⁻-Ionen (1 gegen 1) und Magnesiumchlorid mit Cl₂ (2 gegen 2), zwei von acht Einträgen. Das hält die
30-%-Grenze, ist aber dieselbe Schwäche, die bei `atome-fuer-ionen` bewusst blieb. Bei Kochsalz mit Cl⁻ bekommt zudem
jede falsche Zahl nur den Verweis auf die Seite. Magnesiumchlorid mit Cl₂ ist das Beispiel des Kastens mit anderer
Zahl. Vorschlag: den Eintrag Kochsalz mit Cl⁻-Ionen streichen, wenn der Test es erlaubt.

**N5. `reihe-bauen`: Text und Erklärung ungenau.** `src/sauerstoff/edle-und-unedle-metalle.yaml`. Deutsch „Bau den
**Anfang** der Reihe selbst“, englisch „Build **part** of the series“; Zink, Eisen, Kupfer sind die Mitte, der Satz
danach nennt Magnesium „ganz links“. Die Erklärung „Das zeigen die beiden ‚ja‘“ passt nicht zur Tabelle: Sie hat vier
„ja“. Vorschlag: „Bau ein Stück der Reihe selbst“; Erklärung „Zink nimmt Eisenoxid den Sauerstoff weg, Eisen dem
Kupferoxid.“ Die Übung selbst ist gut: Start Kupfer, Eisen, Zink, lösbar nur mit der Tabelle.

**N6. `rueckwaerts-vermuten`: Die richtige Option fällt auf.** `src/elektronen/elektrolyse.yaml`. Sie steht als letzte
und ist mit der Klammer „(etwa einem Netzgerät)“ doppelt so lang wie jede andere. Auch bei `was-wird-aus-dem-nagel`
steht die richtige Option zuletzt; die Reihenfolge wechselt beim Neuladen nicht. Vorschlag: richtige Option an eine
mittlere Stelle; „Netzgerät“ in den Satz zum Versuch darunter („an einer Spannungsquelle, einem Netzgerät“).

**N7. Beispiel und Aufgabe mit demselben Paar.** `src/elektronen/elektronenuebergang.yaml`. Das Beispiel rechnet Zink in
Ag⁺-Lösung; der Generator `atome-fuer-ionen` zieht dasselbe Paar (gesehen: „Zink … Ag⁺ … 36 Silber-Atome“), nur in der
Gegenrichtung gefragt. Das ist als erste Aufgabe nach einem Beispiel in Ordnung, macht diese eine Ziehung aber leicht.
Kein Handlungsbedarf, wenn die Stufe „leicht bis schwer“ so gewollt ist.

**N8. `edel-oder-unedel`: Rückmeldung knapp.** Dieselbe Seite wie N5. Wer nur eine der zwei richtigen Aussagen wählt,
liest nur den Tipp „Der Platz in der Reihe zählt.“ Die Erklärung nach der Lösung („Eine Schutzschicht macht nicht edel.“)
deckt nur eine von vier Aussagen. Die Aussagen selbst sind fachlich richtig und die Aufgabe prüft das Lernziel.

**Plattform, unverändert (für den PR):** Nach „Richtig!“ bleibt bei `wo-steht-chrom` und `reihe-bauen` an einem Eintrag
„(am falschen Platz)“ stehen. Die Marke „© CC0-1.0“ liegt im Material-Bild der Reihe bei 360 px über dem unteren Rand der
Kästchen Ag und Au. „Lösung“ erscheint schon nach dem ersten Fehlversuch.

## Fachlich geprüfte neue Aussagen (richtig)

- Mg²⁺ + 2 e⁻, 2 Cl⁻ → Cl₂ + 2 e⁻, 6 Mg ↔ 12 Cl⁻ ↔ 6 Cl₂; alle acht Einträge von `schmelzen.yaml` mit `z`, `e`, Frage und
  Lösungsweg; die Zahlen 4 bis 28 gehen in jedem Fall glatt auf.
- Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag; Reduktionsmittel = Donator, wird oxidiert; Oxidationsmittel = Akzeptor, wird reduziert.
- „Das Wasser verdampfen lassen“: Zinkiodid bleibt zurück.
- Daniell-Element: Zink Minuspol und Anode, Kupfer Pluspol und Kathode; Diaphragma porös.
- `edel-oder-unedel`: alle vier Aussagen und ihre Bewertung; `wo-steht-chrom`: Chrom zwischen Aluminium und Eisen.
- Wiederholung: 2 Mg + O₂ → 2 MgO; Na → Na⁺ + e⁻; Cl₂ + 2 e⁻ → 2 Cl⁻.

## Nicht geprüft

- Alles, was der Diff `81c6058..855087a` nicht berührt; unveränderte Übungen wurden nicht erneut gelöst.
- `lernapps check`, Tests, e2e und Build: nicht gestartet. Die Angaben dazu in `aenderungen-lernpruefung.md` sind
  ungeprüft übernommen.
- Selbsteinschätzung: nur Auswahl, Reihenfolge, Startfolgen und Bilder der Aufgaben angesehen (Kapitel 1 de und en,
  Kapitel 2 de), nicht bis zum Ergebnis durchlaufen.
- `hochofen-aufgaben` und `welche-paare`: nur Platz und Material geprüft (Text unverändert), nicht neu gelöst.
  `oxide-zaehlen` nur auf Deutsch gelöst; die englischen Meldungen in der Quelle gelesen.
- Quellen und Belege für Stoffwerte und Gefahren, Fassung ohne JavaScript, Dunkelmodus, Tastatur, Screenreader,
  Breiten über 360 px.
- Bedient wurde mit einem Skript, nicht von Hand: Ziehen am Griff bei `ordering` ist ungeprüft, benutzt wurden die
  Pfeile.
