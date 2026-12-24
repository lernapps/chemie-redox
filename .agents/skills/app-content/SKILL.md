---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Redoxreaktionen“ (`strand: chemie/chemische-reaktion`), Auftrag lernapps/apps#425. Leitbild: Ein Teilchen gibt
etwas ab, ein anderes nimmt es auf; erst Sauerstoff, dann Elektronen. Regeln des Epics:
`git show origin/vorgaben:konzepte/epic/regeln.md` (gelten vor dem Issue). Recherche und Seitenschnitt:
`.vibe/plans/01-chemie-redox.md`; Skizzen: `.vibe/sketches/seiten.md`.

## Curriculum

Ohne Land und Schulform; die Reihenfolge gibt die Lernlandkarte Chemie vor (`requires`). Zur Einordnung: KMK-
Bildungsstandards Chemie MSA S. 15, LehrplanPLUS Bayern Chemie 9 (NTG) Lernbereich 3, Kerncurriculum Hessen S. 32–33.
Keine Klassenstufe in Titel, Texten, README oder Katalog.

## Competencies

| Kapitel | „Ich kann …“ | id | Seite (`src/…yaml`) | Übungsarten |
|---|---|---|---|---|
| sauerstoff | Oxidation und Reduktion als Aufnahme und Abgabe von Sauerstoff beschreiben | oxidation-und-reduktion | `sauerstoff/oxidation-und-reduktion` | single-choice, multiple-choice, matching, number |
| sauerstoff | Metalle nach ihrer Reaktionsfähigkeit mit Sauerstoff in edle und unedle Metalle ordnen | edle-und-unedle-metalle | `sauerstoff/edle-und-unedle-metalle` | ordering, multiple-choice, generated, matching |
| elektronen | eine Redoxreaktion als Übertragung von Elektronen zwischen Teilchen beschreiben | redoxreaktion-als-elektronenuebergang | `elektronen/elektronenuebergang` | matching, generated, single-choice, true-false |
| elektronen | erklären, wie im galvanischen Element chemische Energie in elektrische umgewandelt wird | galvanisches-element | `elektronen/galvanisches-element` | labelled-figure, ordering, single-choice, multiple-choice |
| elektronen | die Elektrolyse einer Salzlösung oder -schmelze als erzwungene Redoxreaktion beschreiben | elektrolyse | `elektronen/elektrolyse` | matching, generated, true-false, single-choice |

- `sauerstoff/edle-und-unedle-metalle`: `reihe-bauen` (in `deutung`, vor dem Bild der Reihe),
  `welche-paare`, `oxide-zaehlen` (`generated`), `edel-oder-unedel`, `hochofen-aufgaben`, `wo-steht-chrom` (leicht nach
  schwer, Nachtrag 3). Aufbau: Thermit (Bild, nur zeigen), Ergebnistabelle, Redoxreihe, eigener Abschnitt `hochofen`
  (eigene SVG), Übungen, Rückblick. Kein C-02: es hat keinen Tiegel.
- Selbsteinschätzung: `selfAssessment` in `<kapitel>/chapter.yaml`, 3 Übungen je Seite (beide Kapitel).

Recap je Kapitel: `das-brauchst-du` (vorhanden). Exercise-ids vergibt die bauende Session und trägt sie hier nach.

- `sauerstoff/oxidation-und-reduktion` (Musterseite): `magnesium-wasserdampf`,
  `kohle-kupferoxid-saetze`, `teilvorgaenge`, `kohlenstoff-nimmt-auf`, `magnesium-brennt-weiter`. Aufbau: C-02, Nahaufnahme (eigenes SVG),
  Schranke, Vorher-Nachher-Tabelle (`TabelleAnzeige`, zwei Spalten, passt bei 360 px), `definition` Oxid, C-06, C-04 mit `fest: true`,
  `definition`-Blöcke, Merkkasten.
- Kapitel 2: nach der Erklärung von leicht nach schwer (Nachtrag 3), Reihenfolge wie hier.
- `elektronen/elektronenuebergang`: `zinkoxid-als-elektronen`, `kupfer-in-silberloesung`, `rollen-zink-kupfer`,
  `redox-ohne-sauerstoff`, `atome-fuer-ionen` (`generated`, `src/data/ionen.yaml`).
- `elektronen/galvanisches-element`: `weg-elektron`,
  `magnesium-kupfer`, `batterie-saetze`, `zelle-beschriften` (Cu/Ag).
- `elektronen/elektrolyse`: `schmelze-elektroden`, `aluminium-gewinnen`,
  `schmelze-produkte` (`generated`, `src/data/schmelzen.yaml`), `elektrolyse-abgeklemmt`.
- Glossar Kapitel 2 führt „Oxidation (Elektronen)“ und „Reduktion (Elektronen)“ als eigene Begriffe.
- Beobachtungen ZnI₂ (grau am Minuspol, braune Lösung am Pluspol sinkt): Uni Wuppertal, chemiedidaktik,
  „auswertung_electrolysis-zinciodid.pdf“. Blasser werdendes Blau beim Eisennagel nicht belegt und nicht behauptet.
- Generator-Tests je Kapitel: `test/generatoren-<kapitel>.test.ts`.

## Content structure

- Abschnitte je Seite, gleiche ids: `einstieg` (erste Aufgabe vor der Erklärung, die Seite beantwortet sie),
  `beobachtung` (nur Sichtbares), `deutung` (Modell, Wörter, Formeln), `uebung`.
- Nahe am Anfang steht, was man danach kann; am Ende, was als Nächstes kommt. Die letzte Seite eines Kapitels blickt zurück.
- Mindestens vier Übungen: erkennen, anwenden, neue Lage. Höchstens 350 Wörter Text, 350 in Aufgaben.
- Geschichte: Kapitel 1 „Wie kommt man an Metall?“, Kapitel 2 „Wie kommt Strom aus Metall?“. Keine realen Personen.
- Ein neues Modell beginnt mit einem Befund, den das alte nicht erklärt: Der Nagel in Kupfersulfatlösung ist ein Redox
  ohne Sauerstoffübergabe zwischen Metallen.

## Einstiege

Regel: `git show origin/vorgaben:konzepte/epic/einstieg.md` (Regeln, Nachtrag 4). Vorher/nachher je Seite:
`.vibe/reviews/einstiege.md`.

- Erst abholen, dann das Thema: mit dem konkreten Ding oder Vorgang anfangen, dann wozu und die Frage. Jede Seite muss
  verständlich sein, wenn sie zuerst geöffnet wird.
- Ein Gedanke je Satz, höchstens etwa 15 Wörter. Ein neues Wort im eigenen Satz erklären, höchstens zwei neue Wörter.
  Was der Einstieg nicht braucht, steht dort, wo es gebraucht wird.
- „Stell dir vor“ steht nur auf der ersten Lernseite (`sauerstoff/oxidation-und-reduktion`).
- Kein Kehrvers: Keine zwei Seiten beginnen gleich. Alltagsdinge (Kabel, Schienen, Zitrone) brauchen kein Labor.
- Das Lernziel kommt nach der Welt und verrät keine Vermutung. Wiederholungsseiten bekommen keinen Einstieg.
- `intro` in `src/app.yaml`: zwei, drei kurze Sätze, auch was man in der App tut. Keine Klassenstufe.

## Terminology

- „du“ / „you“. Deutsch ist Ausgang, Englisch vollständig.
- Iod, Oxid, Calcium; Ausgangsstoffe und Produkte (Edukte nur im Glossar); Schmelz- und Siedetemperatur; Kathode (nicht
  Katode); Oxonium-Ion H₃O⁺, nie H⁺ als Teilchen in Wasser; „Wasser“ Stoff, „Wasser-Molekül“ Teilchen.
- Glossar (beim ersten Vorkommen je Seite kurz erklären): Oxidation = Aufnahme von Sauerstoff, ab Kapitel 2 Abgabe von
  Elektronen; Reduktion = Abgabe von Sauerstoff, ab Kapitel 2 Aufnahme von Elektronen; Redoxreaktion; edles/unedles
  Metall; Donator, Akzeptor, Reduktionsmittel, Oxidationsmittel (ab Kapitel 2); Teilgleichung; Elektrode; Anode (dort
  läuft die Oxidation); Kathode (dort die Reduktion); Elektrolyt; Diaphragma; galvanisches Element; Elektrolyse.
- Die Anode ist im galvanischen Element der Minuspol, bei der Elektrolyse der Pluspol: ausdrücklich sagen.
- Gleichungen: `formula` mit `\ce{…}`; in `UebergabeAnzeige` Unicode (`Cu²⁺`). Zustände (s), (aq) nur, wo erklärt.

## Exercise patterns

| Muster | Baustein | Form | Beispiel | Daten |
|---|---|---|---|---|
| Geber und Nehmer | oxidation-und-reduktion, elektronenuebergang | `matching` Teilchen ↔ Rolle; `single-choice` „Was wird oxidiert?“ mit einer Reaktion, die die Seite nicht zeigt | Mg + CuO → MgO + Cu | keine |
| Reihe | edle-und-unedle-metalle | `ordering` ohne Zahlen; `generated` „reagiert das Paar?“ mit `naiv(task)` | Eisen + Silberoxid | `src/data/redoxreihe.yaml` |
| Teilgleichung | elektronenuebergang | `generated`: Zahl der e⁻ oder Koeffizient, `naiv(task)`; Rückmeldung nennt Fehler und Weg, nie das Ergebnis | Zn → Zn²⁺ + ? e⁻ | `src/data/redoxreihe.yaml` |
| Zelle | galvanisches-element | `labelled-figure` (`legend: false`), `ordering` Weg des Elektrons | Daniell-Element | keine |
| Vorhersage an Elektroden | elektrolyse | `generated` Produkte einer Schmelze, `naiv(task)` | MgCl₂-Schmelze | `src/data/schmelzen.yaml` |

Generatoren: Test `test/generatoren-<kapitel>.test.ts` (naive Antworten je Generator dort eintragen), 67 Seeds, der naive Löser liegt in mindestens 70 % falsch, keine feste Antwort öfter als in 30 % richtig.
`src/data/redoxreihe.yaml`: rang von unedel (1) nach edel: Mg, Al, Zn, Fe, Cu, Ag, Au. Gezeigt und geordnet wird immer
**edel oben, unedel unten** (Vorgabe des Issues): Bild, `ordering`, Rückmeldungen („über“, „unter“).
„Reagiert das Paar?“ fragt als Anzahl (0–3 von drei Oxiden), weil Ja/Nein zu leicht zu raten ist; Gold kommt darin
nicht vor.

## Figures

- Jedes Bild trägt die Marke Stoff (grün), Teilchen (blau) oder Formel (violett), immer mit dem Wort.
- Die Brücke (`elektronenuebergang`): CuO + Fe als Sauerstoff- und als Elektronenübergabe, O²⁻ bleibt. Sie ist die
  Leitidee; nicht kürzen.
- Nach jeder Vermutung steht eine Schranke (`SchrankeAnzeige` mit `knopf`, beim Thermit `VersuchAufdecken`): Alles
  dahinter (Bild, Bildunterschrift, Begriffskasten, Tabelle, Aufgaben) erscheint erst mit dem Knopf
  (`components/Schranke.ts`). Ein Versuch in Schritten steht davor, seine Sätze verweisen nicht auf Verdecktes. Auch
  Text und `description` davor verraten nichts. Eine Tabelle hinter einer Schranke ist `TabelleAnzeige`, kein
  `table`-Block: Die Tests der Plattform verlangen, dass Tabellen-Blöcke und Komponenten beim Laden sichtbar sind.
  Nach jeder Änderung bei 360×800 de und en im Browser ansehen.
- Gefahren der Lösungen (0,1 mol/L, Datenblätter): Kupfersulfat ITW 181271 und Zinksulfat Neofroxx LC-10664, beide
  GHS07, GHS09, „Achtung“; Reste sammeln, nicht in den Ausguss.
- C-06 `UebergabeAnzeige` (`docs/UebergabeAnzeige.md`) für jede Übergabe; `nojs` ist Pflicht.
- Selbst gezeichnete SVG: Redoxreihe, Hochofen, Daniell-Element, Elektrolyse; lesbar bei 360 px und im Dunkelmodus, nie
  nur Farbe. Beschriftung sagt, worauf man schaut; `alt` sagt, was zu sehen ist; Aufgabenbilder zeigen nie die Antwort.
- C-02 `VersuchAnzeige` und C-04 `AtomBilanzAnzeige`: übernommen, nicht umbauen. Nutzung:
  `git show origin/vorgaben:konzepte/komponenten/C-02/README.md` (bzw. `C-04/`, dazu `atom-bilanz.yaml`). C-04:
  `formel` und `symbol` als Sprachkarten. C-02 hat kein Voltmeter und keine Spannungsquelle: dafür Bild und Text.
- C-04 (Stand lernapps/chemie-gleichungen `399dcd6`): Die Zahlen werden bei einem Wechsel der Props nicht neu gesetzt.
  Stehen mehrere Gleichungen auf einer Seite, bekommt jede ihren eigenen Block mit eigenem `id`; wer die Komponente in
  Vue umschaltet, setzt je Gleichung einen `key`.
- Daniell-Bild: Sulfat-Ionen wandern durch die Trennwand zum Zink; kein Pfeil zeigt Kupfer-Ionen auf dem Weg zum Zink.
- C-03 wird nicht eingesetzt (Begründung im Plan, „Key decisions“).
- Piktogramme nur aus `konzepte/daten/piktogramme/` (mit Nachweis), mit Wort, für die Konzentration im Versuch und erst
  nach Prüfung an einem Sicherheitsdatenblatt eines Herstellers, der ECHA oder der RiSU.
- Die Schnittstelle `gestis-api.dguv.de` und jedes Token, das uns niemand gegeben hat, sind tabu (Regeln, Nachtrag 2);
  eine Quelle mit 401 oder 403 ist nicht offen. Das steht auch im Auftrag jedes Subagenten.

## Sources

Adressen und was sie belegen: Abschnitt „Recherche“ im Plan (Lehrpläne, Wikibooks, Serlo, lernhelfer, chemie.de,
Seilnacht, Uni Bayreuth). Nur Fakten, keine Sätze. Vor dem Schreiben noch offen, siehe „Ungeprüft“ dort: Gefahren der Stoffe,
`stoffe.yaml`, Zusammensetzung des Eisenoxids. Zitronenbatterie, Reaktion am Kupfer: siehe unten.

## Adding a chapter or round

1. Baustein aus der Karte wählen, `requires` prüfen. 2. Recherche im Plan ergänzen. 3. `src/<kapitel>/chapter.yaml` und
Seite anlegen, Seite in `pages` listen, Kapitel in `src/app.yaml`, 1 bis 3 Übungen in
`selfAssessment` aufnehmen (Skill `lernapps-explainer-self-assessment`). 4. Übungen nach den Mustern. 5. Diese Datei
nachführen. 6. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`. 7. Commit.

## Rules learned from mistakes

Abnahme (`.vibe/reviews/abnahme.md`):

- Vermutungen vor einem Versuch sind `vue-component` `VermutungAnzeige`, nie eine bewertete Übung: kein „Richtig“ vor
  dem Versuch. Die Optionen sind gleich gebaut; Titel, `description` und Text darüber nennen die Antwort nicht.
- Jedes Kapitel endet mit einer schweren Übung (Kapitel 1 `wo-steht-chrom`, Kapitel 2 `elektrolyse-abgeklemmt`).
- Rückmeldungen nie so bauen, dass die Meldung die Zahl festlegt (eins zu viel, eins zu wenig, Gegenzahl).
- Beispielstoffe und Generatorwerte nur, wenn belegt ist, dass sie sich so verhalten; die Lösung mit benennen
  (Aluminium reagiert mit Kupferchlorid-, nicht mit Kupfersulfat-Lösung).

Aus der Lernprüfung (`.vibe/lernpruefung.md`):

- Was eine Aufgabe zu rechnen verlangt, macht die Seite vorher mit einem Beispiel vor; Generatoren haben `steps`.
- Generator-Daten nur mit bekannten Stoffen; die 30-%-Grenze über die Art der Frage halten, nicht über Exoten.
- Seiten-, Abschnittstitel und `description` nennen die Antwort der Einstiegsaufgabe nicht.
- `ordering`: Die Startfolge hängt an der id (`mixed`); im Browser ansehen, ob sie die Aufgabe schon halb löst.
- Selbsteinschätzung: Aufgaben bringen mit, was sie brauchen (`material`).

- Richtige Optionen stehen app-weit an wechselnden Stellen (auch erste und letzte), nie in einem Muster wie 2-4-6.
- Jede Recap-Seite setzt `recapTitles`, sonst zeigt die Plattform die ids als Linktext.
- Haltepunkte nur mit der Antwort des Genehmigers abhaken; ein Zitat aus dem Auftrag ist keine Antwort (Gerüst).
- „Geprüft“ und „gelesen“ nur für Geöffnetes; alles andere heißt ungeprüft (Gerüst).
- Thermit und Versuche mit Gefahrstoffen nur zeigen: keine Mengen, keine Anleitung (Regeln §5).
- Zitronenbatterie: Zink gibt Elektronen ab. Kupfer wird nicht verbraucht; fließt Strom, nehmen an ihm vor allem
  Oxonium-Ionen die Elektronen auf (2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O, Vorgabe des Auftraggebers). Die Zitrone liefert die leitende Flüssigkeit, nicht die
  Energie. „Die Metalle liefern“ ist falsch. Die Quellen sind sich nicht einig: Ohne Last (Voltmeter) reagiert dort
  wohl vor allem Luftsauerstoff (`.vibe/reviews/einstiege.md`); die Seite sagt nicht, dass er unbeteiligt ist.
- Ein Einstieg nennt nicht, was der Versuch erst zeigt, auch nicht im Titel des Abschnitts.
- Übungen nehmen keine Reaktion vorweg, die eine spätere Seite zeigt (Thermit).
- Der zweite Knopf einer Schranke heißt nach seinem Abschnitt (`Schranke.ts`): nie zwei gleiche Knöpfe untereinander.
- Eine einzelne Zitrone bringt keine gewöhnliche Lampe oder LED zum Leuchten: Spannung mit dem Voltmeter messen.
- Elektrolyse von Zinkiodid und Versuche mit Kupfersulfat nur zeigen, ohne Mengen.

Aus der Lernenden-Prüfung der Musterseite (`.vibe/reviews/musterseite-lernende.md`):

Übungen
- Ohne die Seite nicht lösbar: nicht am Namen ablesbar („Oxid“ klingt nach „oxidiert“; Wasser als Geber bricht das),
  kein verräterisches Wort („verschwindet“), neue Reaktion statt des Musters vom Beispiel, kein bloßes Formelrechnen.
- Das Lernziel selbst üben, in beide Richtungen: wer gibt ab **und** wer nimmt auf. Zuordnungen bekommen `distractors`,
  damit nicht jedes Etikett genau einmal passt.
- `number` setzt immer `unit`. Gelesen wird nur dieses eine Wort hinter der Zahl: so fragen, dass es naheliegt.
- Rückmeldungen und Tipps nennen den Fehler mit Bezug („beide Seiten“, „die Wörter“ ohne Bezug versteht niemand) und
  passen zu jeder falschen Antwort, denn der Tipp erscheint unabhängig von der Wahl.

Figuren und Komponenten
- Text und Bild passen zusammen. Was die Komponente nicht zeigen kann (Glühen, zwei Stoffe nebeneinander), bekommt ein
  eigenes Bild; nie etwas beschreiben, das nirgends zu sehen ist.
- Jede Komponente hat davor einen Satz: wozu, und was man bedient (auch: „hier bedienst du nichts“).
- Die Frage steht vor der Antwort, und weder Text noch Beschriftung beantworten sie vorher. In C-06 sind `worte.geber`
  und `worte.nehmer` deshalb Seitennamen („Kupfer-Seite“), nicht „gibt ab“: sie bleiben zu allen Zeitpunkten stehen.
- Die Marke „Teilchen“ erklären, wenn im Kreis eine Formel steht (Modell: ein Paar; echt: sehr viele), und sagen, was
  Ränder und Farben unterscheiden.
- Dieselbe Gleichung nicht zweimal ohne Grund; wenn doch, sagt der Text, was die zweite Darstellung neu zeigt.
- In eigenen SVG keine Beschriftung unten rechts: dort liegt der Lizenzhinweis der Plattform.

Texte
- Jedes Fachwort der Seite kommt als `definition` ins Glossar, auch kleine wie „Oxid“.
- Stoff und Teilchen nicht vermischen; kein Wort einführen („Gitter“), das die Seite nicht braucht oder erklärt.
- Ein Vorgang heißt überall gleich (erhitzen, es glüht auf). Seitentitel sind app-weit eindeutig, auch die der Recaps.

