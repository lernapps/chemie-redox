# Abnahme beider Kapitel (lernapps/apps#425)

Stand 2026-12-23, Ausgang `855087a`. Grundlage: `.vibe/lernpruefung-nach.md` (N1–N8) und sechs Abnahmepunkte für alle
Seiten, de und en, samt Selbsteinschätzung. Geprüft und behoben von derselben Session: keine unabhängige Nachprüfung.

## A · Funde der Nachprüfung

| Fund | Änderung |
|---|---|
| N1 Pole | `galvanisches-element`, `einstieg`: Die beiden Bleche sind die Pole, nicht die Anschlüsse des Voltmeters. |
| N2 `oxide-zaehlen` | Meldungen „eins zu viel“ und „eins fehlt“ gestrichen (auch ohne Richtung legte der Text die Zahl nahe; es kommt der Tipp). Die Meldung zur Gegenzahl nennt nur noch die Richtung der Reihe. |
| N3 Beispielschluss | „Bei Aluminiumoxid gibt jedes O²⁻-Ion 2 e⁻ ab.“ |
| N4 Antwort = gegebene Zahl | Kochsalz mit Cl⁻-Ionen gestrichen. Es bleiben zwei Fälle (Magnesium- und Calciumchlorid mit Cl₂, 2 gegen 2): 2 von 7, 28,6 %. |
| N5 `reihe-bauen` | „Bau ein Stück der Reihe selbst“; Erklärung nennt Zink/Eisenoxid und Eisen/Kupferoxid. |
| N6 richtige Option fällt auf | Optionen von `rueckwaerts` und Nagel gleich gebaut; „Netzgerät“ steht beim Versuch. |
| N7 Beispiel = Aufgabe | `atome-fuer-ionen` zieht Zink mit Silber nicht mehr. |
| N8 `edel-oder-unedel` | Erklärung zur ganzen Aufgabe kurz neu (Zink, Silber), Tipp fragt nach dem Platz in der Reihe. |

## B · Abnahmepunkte

### 1 Vermutungen verraten nichts

Befund: Alle sechs Vermutungen waren bewertete `single-choice`-Übungen und zeigten vor dem Versuch „Richtig!“. Dazu
standen Antworten im Text darüber („Verbindung aus Kupfer und Sauerstoff“; `description` „Wie eine Redoxreaktion Strom
liefert“; „lässt Ionen durch“), Optionen waren ungleich lang, und Rückmeldungen nahmen das Ergebnis vorweg („kein
flüssiges Eisen“).

Geändert: Die sechs sind jetzt `VermutungAnzeige` (neu, mit Test): Die Wahl wird nur gemerkt, ohne Bewertung und ohne
Text je Option. Die Frage zum Kupfer heißt jetzt „Wer nimmt dem Kupferoxid den Sauerstoff ab?“. Optionen gleich gebaut;
`description`, Einstiegssatz und Trennwand-Satz umformuliert. Die Auflösung steht nach dem Versuch im Text.
Im Browser (360 px, de und en): vor und nach der Wahl kein „Richtig“, nur „Notiert“.

Kosten: Die Vermutungen haben keine Übungs-id mehr und zählen nicht zum Ergebnis.

### 2 Schwere Übung am Ende jedes Kapitels

- Kapitel 1: `wo-steht-chrom` (zwei Versuche und die Reihe verbinden). Unverändert.
- Kapitel 2: `elektrolyse-abgeklemmt` war eine Wahl aus vier mit zweimal „Nichts“, zweimal „Spannung“. Jetzt
  `multiple-choice` mit sechs Aussagen (Elektronenrichtung, Anode und Kathode, Oxidation und Reduktion kehren sich gegenüber der Elektrolyse um; die Pole kehren sich nicht um: Der Zink-Stab ist vorher und nachher Minuspol), mit kleinem Motor statt
  Voltmeter. Neu in der Selbsteinschätzung als letzte Aufgabe.

### 3 Jedes Lernziel wird geübt

| Lernziel | Übungen |
|---|---|
| Oxidation/Reduktion mit Sauerstoff | `magnesium-wasserdampf`, `kohle-kupferoxid-saetze`, `teilvorgaenge`, `kohlenstoff-nimmt-auf`, `magnesium-brennt-weiter` |
| edle und unedle Metalle ordnen | `reihe-bauen`, `welche-paare`, `oxide-zaehlen`, `edel-oder-unedel`, `wo-steht-chrom` |
| Elektronenübertragung | `kupfer-in-silberloesung`, `rollen-zink-kupfer`, `redox-ohne-sauerstoff`, `atome-fuer-ionen` |
| galvanisches Element | `weg-elektron`, `magnesium-kupfer`, `batterie-saetze`, `zelle-beschriften` |
| Elektrolyse als erzwungene Redoxreaktion | `schmelze-elektroden`, `schmelze-produkte`, `elektrolyse-abgeklemmt`; „erzwungen“ selbst nur im Text und in der Vermutung |

Die Sätze der Wiederholungsseiten sind Voraussetzungen, keine Lernziele dieser App. Kein Verstoß.

### 4 Lösung nicht über der Aufgabe

- `edel-oder-unedel`: Der Kasten „Alufolie“ beantwortete die erste Aussage. Ersetzt durch den Übertrag auf ein
  Zinkdach (Zink: unedel, Schutzschicht aus Oxid und Carbonat, chemie.de „Zink“).
- Sonst: Bilder und `alt` der Aufgaben zeigen nur die Reihe, den Hochofen oder die unbeschriftete Zelle.
- Bewusst gelassen: `hochofen-aufgaben` und `weg-elektron` fragen ab, was weiter oben erklärt und gezeigt ist (nicht im
  Kasten direkt über der Aufgabe). Der Seitentitel „Elektrolyse“ ist der Fachbegriff des Lernziels.
- Nebenbei: `hochofen-aufgaben` verwies in der Selbsteinschätzung auf ein Bild, das dort fehlte; jetzt als Material dabei.

### 5 Rechenaufgaben und Toleranzen

Alle Antworten sind ganze Zahlen mit Toleranz 0, gerundet wird nirgends. Im Browser:

- `kohlenstoff-nimmt-auf`: 5 · 5,5 · 5,9 · 6,4 · 6,001 · 7 abgelehnt; 6 · 6,0 · „6 Atome“ angenommen.
- `oxide-zaehlen`, `atome-fuer-ionen`, `schmelze-produkte` (je mehrere Aufgaben, de und en): richtig ±0,4 und +1
  abgelehnt, die richtige Zahl angenommen.

Kein Verstoß.

### 6 Beispielstoffe

| Stoff, Verhalten | Beleg | Folge |
|---|---|---|
| Aluminium in Cu²⁺-Lösung: mit Kupfersulfat ohne Chlorid keine sichtbare Reaktion | edu.rsc.org „The reaction of aluminium and copper(II) sulfate“ (nur Suchzusammenfassung); citadel.sjfc.edu/faculty/aignatchenko/Aluminum-foil-corrosion.html: 2 Al + 3 CuCl₂ → 2 AlCl₃ + 3 Cu | `atome-fuer-ionen` nennt jetzt Kupferchlorid- bzw. Silbernitrat-Lösung |
| Al + 3 Ag⁺ → Al³⁺ + 3 Ag | Klett, Lösungen Elemente Chemie (nur Suchzusammenfassung) | bleibt |
| Mg, Zn, Fe mit Cu²⁺ und Ag⁺ | Redoxreihe (chemie.de „Elektrochemische Spannungsreihe“, Plan) | bleibt |
| Kaliumbromid-Schmelze → Kalium | nicht belegt | ersetzt: Zuordnung mit Kochsalz, Generator mit Lithiumchlorid |
| Lithiumchlorid (mit KCl), Schmelzflusselektrolyse | chemie.de „Lithium“ | neu |
| Natriumchlorid (Downs) | chemie.de „Natrium“ | bleibt |
| Magnesiumchlorid | chemie.de „Magnesium“ | bleibt |
| Calciumchlorid | en.wikipedia.org „Calcium“ (Production) | bleibt, jetzt auch mit Cl₂-Frage |
| Aluminiumoxid, Sauerstoff reagiert mit der Graphit-Anode | chemie.de „Aluminium“ | bleibt; Aufgabentext „Schmelze mit …“, weil gelöst in Kryolith |
| Chrom reduziert Eisenoxid | Bildungsenthalpien Cr₂O₃ −1128 kJ/mol, Fe₂O₃ −824 kJ/mol (en.wikipedia.org); je O₂ −752 gegen −549: eigene Rechnung | bleibt |
| Aluminium reduziert Chromoxid | en.wikipedia.org „Chromium(III) oxide“ | bleibt |

Generator `oxide-zaehlen` (Magnesium bis Silber, Oxide derselben): Die Reihenfolge ist die der Redoxreihe; die Paare
sind **nicht einzeln** im Versuch belegt. Magnesium mit Aluminiumoxid und Paare mit Silberoxid (zerfällt beim
Erhitzen selbst) folgen dem Schulmodell.

Nicht neu geprüft: die übrigen Stoffe der Seiten (Versuche und Beobachtungen wie in `schluss-fach.md` und im Plan,
„Ungeprüft“). `gestis-api.dguv.de` nicht benutzt.

### Regeln §4: Rückmeldungen

Geändert, weil sie das Ergebnis nannten: `oxide-zaehlen` (siehe N2), `magnesium-brennt-weiter` („Auch ein Gas kann
Sauerstoff abgeben“), `aluminium-gewinnen` („Aluminium ist unedel“, „enthält Aluminiumoxid“).

## Geprüft

`npx vp check`, `npx vp test run`, `npx --no -- lernapps check` (Hinweise `explainer-text-load` zu Textblöcken in Folge
in `elektronenuebergang` und `galvanisches-element`), e2e mit dem vorhandenen Chromium über eine vorübergehende
Konfiguration, Browser bei 360 px. Die Tests zählten damals die Seeds 0–66 und nicht so, wie die Seite zieht (siehe C).

Ungeprüft: Screenreader, Tastatur der neuen Komponente von Hand, Selbsteinschätzung bis zum Ergebnis.

## C · Zweite Nachprüfung (`.vibe/lernpruefung-nach2.md`)

| Fund | Änderung |
|---|---|
| M1 Antwort = gegebene Zahl | `atome-fuer-ionen`: Magnesium, Zink, Eisen mit Cu²⁺ nur noch mit k = 6 oder 12; Magnesium und Eisen mit Ag⁺ nur mit k = 24, 30, 36. So hat jede Rechenart 6 von 24 Aufgaben: „abschreiben“ stimmt in 25 %, halbieren auch. Streichen zweier Paare (Vorschlag) hätte „halbieren“ auf 40 % gehoben. |
| Zählweise | Alle drei Generatoren zählen im Test über `taskSeeds`, also jede verschiedene Aufgabe einmal, wie die Seite zieht. |
| Seitenzählung | Danach stimmte bei `oxide-zaehlen` die feste Antwort 2 in 31 %. `given` zieht jetzt m zuletzt (andere 67 von 360 Aufgaben): höchstens 28 %. |
| K1 | Doppelter Eintrag Aluminiumoxid entfernt. Calciumchlorid mit Cl₂ bleibt: Ohne ihn stimmte „verdoppeln“ in 2 von 6 (33 %). |
| K2 | „Schmelze mit …, Ionen …“ statt zweier Klammern; `schmelze-elektroden` nennt „Natriumchlorid“. |
| K3 | Drei Sätze in `galvanisches-element` neu (Spannung zwischen den Polen, „Was genau“, Motor im Draht). |
| K4 | `elektrolyse-abgeklemmt` nennt Stab 1 (Zink) und Stab 2 (Iod). „Pole kehren sich um“ in B 2 korrigiert: Das gilt nicht und steht nicht in der App. |
| K5 | Thermit-Optionen ohne Punkt (kein „..“ mehr ohne JavaScript); englische Optionen bei Thermit und Elektrolyse so verlängert, dass die zutreffende nicht die längste ist. Offen: Die Wahl ist nach Neuladen und Sprachwechsel weg (bräuchte Speicher); beim Daniell-Element steht das Bild auf breiten Schirmen neben der Frage in Sicht. |
| K6 | `aluminium-gewinnen` zeigt die Redoxreihe als Material. |
| K7 | Offen: „1 Oxide“. Die Einheit eines Zahlenfelds kennt keine Einzahl (Vorlage). |

Geprüft nach C: `npx vp check`, `npx vp test run` (55 bestehen), `npx --no -- lernapps check` (nur die zwei Hinweise
`explainer-text-load`), e2e (109 bestanden, 9 übersprungen), Browser bei 360 px, de und en: geänderte Aufgaben
angesehen; `atome-fuer-ionen` Aufgabe 1 bis 24 mit der gegebenen Zahl beantwortet: 6 richtig. Keine unabhängige
Nachprüfung von C.
