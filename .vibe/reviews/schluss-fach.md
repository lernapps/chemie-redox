# Schlussprüfung Fach: Chemie, Sicherheit, Bildrechte

Stand `892d97d` (Branch `work`), 2026-12-23. Geprüft: Quelltext aller Seiten, Daten, Komponenten und SVG (de und en), Vorschau
auf Port 5291 (Ansicht bei 800 und 900 px). Nichts am Quelltext geändert, nichts committet.

**Urteil: noch nicht freigeben.** Reaktionsgleichungen, Teilgleichungen, Redoxreihe, Anode/Kathode und die Rechenformeln der
Generatoren stimmen. Vor dem PR beheben: P1.

## P1 – falsch oder sicherheitsrelevant

1. `src/elektronen/elektronenuebergang.yaml`, `kupfer-in-silberloesung`, `explanation`: „Dasselbe Kupfer, das bei Eisen
   nimmt, gibt hier“ (en ebenso). Falsch: Bei Fe + Cu²⁺ nimmt das **Kupfer-Ion**, nicht das Kupfer-Metall.
   Beleg: Teilgleichung derselben Seite, Cu²⁺ + 2 e⁻ → Cu.
   Vorschlag: „Beim Eisennagel nimmt das Kupfer-Ion Elektronen auf. Hier gibt das Kupfer-Atom welche ab, an das Ion des
   edleren Silbers.“
2. `src/elektronen/elektrolyse.yaml`, Definition „Elektrolyse“ (auch Glossar): „Eine Redoxreaktion, die Strom erzwingt“
   liest sich als „die Reaktion erzwingt Strom“, also verkehrt herum. „Sie zerlegt eine Lösung“ ist ebenfalls falsch.
   Vorschlag: „Eine Redoxreaktion, die durch Strom erzwungen wird. Dabei wird eine gelöste oder geschmolzene Verbindung
   zerlegt.“
3. `elektrolyse.yaml`, `schmelze-produkte`, `mistakes` und `hint`: „gibt jedes Molekül beim Entstehen mehrere Elektronen
   ab“ / „wie viele gibt ein Cl₂-Molekül beim Entstehen ab“. Falsch: Die **Ionen** geben Elektronen ab, nicht das
   entstehende Molekül. Die zweite Meldung („es entstehen nicht mehr Moleküle als Ionen abgeben“) ist unverständlich.
   Vorschlag: „Das ist die Zahl der Elektronen. Für ein Molekül geben die Ionen mehrere Elektronen ab.“ / Tipp: „Wie viele
   Elektronen geben die Ionen ab, aus denen ein {{s.gas}}-Molekül entsteht?“ / „Zähle Elektronen, nicht Atome.“
4. `src/sauerstoff/edle-und-unedle-metalle.yaml`, Tabelle „Metall + Oxid erhitzt“: als Versuchsergebnisse dargestellt, laut
   Plan aber zum Teil aus der Reihe abgeleitet.
   - „Kupfer + Silberoxid: ja“ beweist nichts: Silberoxid zerfällt schon beim Erhitzen ohne Kupfer in Silber und
     Sauerstoff (Beginn etwa 200–300 °C, an Luft vollständig um 400 °C).
     Beleg: Waterhouse u. a. 2001, https://pubs.rsc.org/en/content/articlelanding/2001/cp/b103226g
   - „Magnesium + Aluminiumoxid: ja“: als Versuch nicht belegt. Die Reaktion ist nur schwach exotherm (aus Tabellenwerten
     gerechnet, etwa −130 kJ für 3 Mg + Al₂O₃); ein sichtbares Ergebnis ist fraglich.
   - Vorschlag: beide Zeilen ersetzen (z. B. Magnesium + Zinkoxid; Kupfer/Silber über den Versuch in Silbersalz-Lösung aus
     Kapitel 2 oder als „Vorhersage“ kennzeichnen). Dann auch den Einleitungssatz „Auch andere Paare wurden erhitzt“ prüfen.
5. Sicherheit, Versuchsdarstellungen:
   - `elektrolyse.yaml`, „Das siehst du“: **gar keine** Sicherheitsangabe, obwohl Iod entsteht. Iod (ECHA, gemeldete
     Einstufungen): u. a. H312, H332, H315, H319, H372, H400; GHS07/08/09, „Gefahr“.
     https://pubchem.ncbi.nlm.nih.gov/compound/807#section=GHS-Classification
     Zinkiodid: je nach Lieferant H315/H319/H410 bis H314; vor dem Eintragen ein Datenblatt wählen.
   - `elektronenuebergang.yaml` (Kupfersulfat) zeigt nur die Schutzbrille. Festes Kupfersulfat-Pentahydrat: H302, H318,
     H410, „Gefahr“: https://www.gm.th-koeln.de/~werkst/sicherheit/sicherheitsdatenblatt/kupfer-II-sulfat%20pentahydrat%20schneeform_2017_01_30.pdf
     Für die Lösung gilt die Konzentration im Versuch (nicht geprüft).
   - `oxidation-und-reduktion.yaml` (Kupfer(II)-oxid): H400, H410, „Achtung“:
     https://isolab.ess.washington.edu/laboratory/safety/sds/copper-ii-oxide.pdf
   - Die Konvention verlangt „Schutzbrille und Piktogramme, immer mit Wort“ (`origin/vorgaben:konzepte/README.md`).
     Vorschlag: ghs05/07 (Kupfersulfat) ergänzen (ghs09 fehlt in `VersuchZeichen.ts`), bei der Elektrolyse mindestens
     Schutzbrille und Gefahrenzeile; oder die Lücke ausdrücklich in den PR.

## P2 – fachlich ungenau oder irreführend

6. `src/data/schmelzen.yaml`: Schmelzen aus Kaliumoxid, Natriumoxid, Lithiumoxid, Magnesiumoxid werden so nicht
   elektrolysiert (K₂O zersetzt sich vorher, MgO schmilzt erst um 2800 °C). Bei Aluminiumoxid (in Kryolith gelöst)
   verbrennt der Sauerstoff an der Kohle-Anode zu CO₂/CO: https://www.lernhelfer.de/schuelerlexikon/chemie-abitur/artikel/schmelzflusselektrolyse
   Vorschlag: nur Chloride und Bromide, Aluminiumoxid mit Satz zur Anode („der Sauerstoff reagiert dort mit dem Kohlenstoff
   weiter“) auch im Lesetext.
7. `galvanisches-element.yaml`, `DaniellAnzeige`, `weg-elektron`: Die Elektronen laufen „durch den Draht am Voltmeter
   vorbei“, das Voltmeter liegt in Reihe und das Element „liefert Strom“. Durch ein Voltmeter fließt praktisch kein Strom
   (sehr großer Innenwiderstand, https://en.wikipedia.org/wiki/Voltmeter). Vorschlag: Verbraucher (Motor) in den Draht,
   Voltmeter parallel; mindestens ein Satz „Das Voltmeter misst nur. Damit Strom fließt, hängt man z. B. einen Motor an.“
8. Ebenda, Definition „Galvanisches Element: Zwei getrennte Halbzellen“: widerspricht der Zitronenbatterie derselben Seite
   (ungetrennt). „Halbzelle“ wird nirgends erklärt. Vorschlag: „Zwei verschiedene Metalle in leitender Flüssigkeit. Im
   Daniell-Element stehen sie in zwei getrennten Halbzellen (je ein Metall in seiner Lösung).“
9. Ebenda: Nur Sulfat-Ionen wandern. Auch Zn²⁺ wandert Richtung Kupferseite. Auflage 5 verbietet nur Cu²⁺ zum Zink.
   Vorschlag: ein Satz ergänzen.
10. Ebenen vermischt / Begriffe:
    - `oxidation-und-reduktion.yaml`, `woher-kupfer`: „Kupfer-Atome … sehen sie nur nicht wie Kupfer aus“. Aussehen ist
      Stoffeigenschaft (Regeln §3). Vorschlag: „Die Kupfer-Atome waren die ganze Zeit da, gebunden an Sauerstoff. Deshalb
      sah der Stoff nicht wie Kupfer aus.“
    - Definition „Oxid“: „Verbindung eines Stoffes mit Sauerstoff“ → „eines Elements“ (en: „of an element“).
    - `elektronenuebergang.yaml`, C-06 Satz 3: „Das Eisen geht als Ion in Lösung, das Kupfer bleibt als Belag“ (Teilchenbild)
      → „Das Eisen-Ion geht in die Lösung. Das Kupfer-Atom bleibt am Nagel; viele davon bilden den Belag.“
    - `redox-ohne-sauerstoff`: „Na + Cl → NaCl (ein Atom Chlor)“ übt eine falsche Gleichung ein → „2 Na + Cl₂ → 2 NaCl“.
11. Englisch, `atome-fuer-ionen`: Sätze beginnen klein („iron stands in a solution … (iron turns into Fe²⁺.)“), weil
    `src/data/ionen.yaml` kleine Namen hat. Vorschlag: Satz umstellen („A piece of {{g.name}} stands …“).

## P3 – Kleinigkeiten

- `edle-und-unedle-metalle.yaml`: „Aluminium holt Eisenoxid den Sauerstoff“ (schief) → „holt dem Eisenoxid den Sauerstoff
  weg“. „Warum rostet Alufolie nicht?“: Rost gibt es nur bei Eisen → „Warum wird Alufolie an der Luft nicht zerfressen?“.
  `hochofen-aufgaben`, Tipp „wohin er sein O gibt“ passt nicht zu Koks.
- `elektrolyse.yaml`, Tabelle: Spaltenkopf „Zelle“ → „Galvanisches Element“.
- Aufgaben, die ohne die Seite lösbar sind (Regeln §4): `wer-gewinnt` und `woher-kupfer` (Einstiegstext verrät viel),
  `zitrone-vermuten`, `rueckwaerts-vermuten`, `elektrolyse-von-selbst`. Besser für die letzte: „Du klemmst die Quelle ab und
  verbindest die belegten Stäbe mit einem Messgerät. Was zeigt es, und warum?“ Übrige Übungen: je Seite etwa 3 bis 4 von 5
  über Wiedergeben hinaus, Schwierigkeit steigt kaum, die Umkehr-Seite ist die leichteste nach der Rechnung.
- `VersuchAnzeige.vue`, `AtomBilanzAnzeige.vue`: Herkunft (Repo, Commit) fehlt im Dateikopf (konzepte/README Regel 3).

## Bildrechte

Keine Verletzung gefunden. Die 8 SVG in `src/images/` sind einfache, offensichtlich von Hand geschriebene Formen ohne
eingebettete Raster, Metadaten oder Fremdverweise, als „eigene Zeichnung, CC0-1.0“ ausgewiesen und in der Medienübersicht
geführt. `DaniellAnzeige`, `ElektrolyseAnzeige`, `UebergabeAnzeige` zeichnen selbst. Die Sicherheitszeichen in
`VersuchZeichen.ts` stammen laut Dateikommentar unverändert von Wikimedia Commons (gemeinfrei, Nachweis in
`origin/vorgaben:konzepte/daten/piktogramme/nachweis.yaml`). Vorschlag (P3): Nachweis auch im Repo ablegen; in der
Medienübersicht erscheinen sie nicht. Die Originale bei Commons habe ich nicht abgeglichen.

## Weiter ungeprüft

- Was an der Kupferelektrode der Zitronenbatterie Elektronen aufnimmt (Text nennt es nicht, gut so).
- Zusammensetzung der Produkte bei CuO + Fe; „rötliches Metall zwischen dunklen Körnern“; „glüht weiter durch“.
- Ergebnistabelle: keine Zeile von mir an einem Versuchsbericht belegt; nur thermodynamisch plausibel (außer den beiden in
  P1 Nr. 4).
- ZnI₂-Beobachtung: die im Inhaltsleitfaden genannte Wuppertaler Auswertung nicht gefunden/geöffnet; braun an der Anode und
  Zink an der Kathode stützt nur eine Suchtreffer-Zusammenfassung (Vorführanleitung University of Colorado,
  https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s120-chemical-rxns-synthesis-decomposition-zn-i2).
- Gefahren: Eisenpulver, Zinksulfat, Silbernitrat ohne Datenblattprüfung; Zinkiodid nur Suchtreffer; Lösungskonzentrationen
  unbekannt. Ein Datenblatt bei Sigma-Aldrich und die RiSU NRW brachen die Verbindung ab (nicht umgangen).
- RiSU (KMK, Stand 21.09.2023, https://www.kmk.org/fileadmin/veroeffentlichungen_beschluesse/1994/1994_09_09-Sicherheit-im-Unterricht.pdf)
  nur stichwortweise: aluminothermische Reaktionen sind als Lehrerexperiment erlaubt, Thermit im Freien mit Sandbett. Die
  Angabe „nur Fachleute, mach es nie nach“ genügt. Zitronenversuch dort nicht gesucht/gefunden.
- Didaktik-Literatur zu Fehlvorstellungen; Rückmeldungen nicht einzeln durchgeklickt (im Quelltext gelesen); Ansicht bei
  360 px und Dunkelmodus nicht geprüft; Generator-Tests nicht ausgeführt.
