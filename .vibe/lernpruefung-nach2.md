# Zweite Nachprüfung Lernbarkeit: nur die Stellen seit `855087a` (lernapps/apps#425)

Stand `4da12b1` (Branch `work`), geprüft am 2026-12-23 von einem Agenten, der weder gebaut noch behoben hat. Kein
Quelltext geändert, nichts committet. Maßstab: `origin/vorgaben` (`konzepte/epic/lernpruefung.md`, `regeln.md`),
`.vibe/lernpruefung-nach.md` (N1–N8), `.vibe/reviews/abnahme.md`.

Vorgehen: `vp dev` auf eigenem Port 5217 (danach beendet), vorhandenes Chrome über ein Playwright-Skript, 360 px, de
und en. Alle sechs Vermutungen mit Tastatur und Maus; `elektrolyse-abgeklemmt` mit zehn Auswahlen (falsch, unvollständig,
richtig) und nur mit Tastatur; `edel-oder-unedel` mit acht Auswahlen; `aluminium-gewinnen` und
`magnesium-brennt-weiter` mit jeder Option; `oxide-zaehlen` vier Aufgaben mit Gegenzahl, ±1 und Komma;
`schmelze-produkte` und `atome-fuer-ionen` je 14 bis 16 Aufgaben je Sprache gelesen, falsch und richtig gelöst, dazu je
300 Aufgaben in Folge gezählt (de). Selbsteinschätzung beider Kapitel bis zur letzten Seite. Fassung ohne JavaScript
für zwei Seiten. Danach den Diff `855087a..4da12b1` gelesen. `npx vp test run`: 55 Tests bestehen.

## Urteil

**N1 und N2 sind behoben.** Die unbewerteten Vermutungen, die neue Schlussaufgabe und die ersetzten Stoffe sind
fachlich richtig und im Browser in Ordnung. **Ein Punkt bleibt vor dem Merge** (M1): Er ist eine Wertung, weil der Test
der Regel formal besteht; im Browser gilt die Regel aber nicht.

| Stelle | Stand | Beleg im Browser |
|---|---|---|
| N1 Pole | behoben | „Die beiden Bleche sind die **Pole**: Dort liegt die Spannung.“ / „The two sheets are the **terminals**: the voltage is there.“ Passt zu „Zink der Minuspol (Anode)“ zwei Absätze später. |
| N2 `oxide-zaehlen` | behoben | „Eines zu viel“ und „Eines fehlt“ kommen nicht mehr: ±1 gibt nur „Lies dazu noch einmal auf dieser Seite nach“. Die Gegenzahl (3 − Antwort) gibt „Prüfe die Richtung: Ein Metall nimmt nur Oxiden rechts von ihm den Sauerstoff weg.“ Das nennt Fehler und Weg, keine Zahl. „2,4“ wird abgelehnt. de und en. |
| N3–N8 | wie in `abnahme.md` gemeldet | Beispielschluss, „Bau ein Stück der Reihe“, neue Erklärungen, Zink mit Silber wird nicht mehr gezogen (0 von 300), „Netzgerät“ steht beim Versuch. Ausnahme N4, siehe K1. |
| Vermutungen (`VermutungAnzeige`, 6 Stück) | in Ordnung | Vor und nach der Wahl kein „Richtig“/„Falsch“, nur „Notiert. Ob du richtig liegst, zeigt dir diese Seite gleich.“ Knopf ist ohne Wahl gesperrt; eine neue Wahl löscht „Notiert“. Tastatur: Tab auf die Gruppe, Leertaste und Pfeile wählen, Enter merkt, Fokusrahmen 3 px sichtbar. Zeilen 44 px und höher, kein Querscrollen. Optionen gleich gebaut (de 25/25/25, 46/45/46, 38/37/37, 39/37/38 Zeichen). Jede Seite löst die Vermutung danach im Text oder Bild auf. Ohne JavaScript steht die Frage mit den Optionen als Satz da. |
| `elektrolyse-abgeklemmt` | in Ordnung, schwer | Sechs Aussagen, drei richtig. Fachlich richtig: Zink gibt von selbst Elektronen ab, der Zink-Stab ist Minuspol und Anode, dort entstehen Zn²⁺; am Iod-Stab Reduktion; Elektronen fließen vom Zink- zum Iod-Stab; der Motor läuft. Jede falsche Aussage hat eine Frage als Rückmeldung, keine nennt das Ergebnis; unvollständig richtige Wahl gibt den Tipp. Nur mit Tastatur lösbar. Letzte Aufgabe der Selbsteinschätzung von Kapitel 2 (de, en), dort gemischt. |
| ersetzte Stoffe | fachlich richtig | Kochsalz-Schmelze: Na⁺ + e⁻ → Na, 2 Cl⁻ → Cl₂ + 2 e⁻. Lithium-, Magnesium-, Calciumchlorid, Aluminiumoxid: alle gezogenen Aufgaben gehen glatt auf (z. B. 20 Li → 10 Cl₂, 8 Ca → 16 Cl⁻, 8 Al → 12 O²⁻). `atome-fuer-ionen` nennt Kupferchlorid- und Silbernitrat-Lösung (8 Al ↔ 12 Cu, 8 Al ↔ 24 Ag, 9 Fe ↔ 18 Ag). Zinkdach statt Alufolie in `edel-oder-unedel`: richtig, der Kasten zur Alufolie erklärt die Schutzschicht weiter oben. |
| §4-Rückmeldungen | behoben | `magnesium-brennt-weiter` („Hat einer sein O verloren?“), `aluminium-gewinnen` (drei Fragen statt Ergebnis). Der Absatz, auf den „Lies den Absatz zur Schmelze“ zeigt, steht auf der Seite. |
| Selbsteinschätzung Kapitel 1 | in Ordnung | `hochofen-aufgaben` zeigt jetzt das Bild des Hochofens. |

## Muss vor dem Merge

**M1. `atome-fuer-ionen`: In 43 % der Aufgaben ist die Antwort die gegebene Zahl.**
- Datei: `src/elektronen/elektronenuebergang.yaml`, Block `atome-fuer-ionen`, `where`; `src/data/ionen.yaml`;
  `test/generatoren-elektronen.test.ts`.
- Beleg: 300-mal „Neue Aufgabe“ (de): 129 Aufgaben mit Antwort = gegebene Zahl. Die Seite zieht jedes der sieben Paare
  gleich oft (je 42 bis 44); drei davon haben gleiche Ladungen (Magnesium, Zink, Eisen mit Cu²⁺). Auch bei 16 Aufgaben
  je Sprache: 7 von 16 (de), 7 von 16 (en). Beispiel: „Ein Stück Eisen steht in Kupferchlorid-Lösung … 36
  Kupfer-Atome“ → 36.
- Warum hier: Regeln §4 verlangt, dass der naive Löser in mindestens 70 % falsch liegt. „Zahl abschreiben“ stimmt in
  43 %. Vor `4da12b1` waren es 3 von 8 Paaren; der Fund N7 (Zink mit Silber gestrichen) hat den Anteil erhöht. Die
  erste Prüfung ging von „einem Viertel“ aus.
- Warum der Test es nicht sieht: Über die Seeds gezählt trifft Faktor 1 nur in 28 % (Seeds 0–999, selbst nachgerechnet;
  0–66: 30 %). Die Seite vergibt die Seeds aber nicht der Reihe nach, im Browser kommt jedes Paar gleich oft.
- Vorschlag: zwei der drei Paare mit gleicher Ladung streichen, etwa `where: "g.z != n.z or g.rang == 3"` (bleiben
  Mg/Ag, Al/Cu, Al/Ag, Zn/Cu, Fe/Ag: 1 von 5). Den Test zusätzlich je Paar zählen lassen, nicht nur je Seed.
- Wenn die Session das nicht behebt: mit diesem Befund und Grund in den PR (Nachtrag 3).

## Kann später

**K1. `schmelze-produkte`: N4 ist nicht kleiner geworden.** `src/data/schmelzen.yaml`. Kochsalz mit Cl⁻ (1 gegen 1) ist
gestrichen, dafür ist Calciumchlorid mit Cl₂ (2 gegen 2) neu. Mit Magnesiumchlorid/Cl₂ sind es wieder zwei Fälle, in
denen die Antwort die gegebene Zahl ist: im Browser 85 von 300 (28 %), knapp unter der Grenze. `abnahme.md` nennt nur
den einen. Aluminiumoxid steht zweimal gleich in der Datei, nur damit die Seeds des Tests passen; im Browser hat das
keine Wirkung. Vorschlag: Calciumchlorid/Cl₂ streichen, den doppelten Eintrag auch.

**K2. Doppelte Klammer.** `schmelze-produkte`: „Eine Schmelze mit Kochsalz (Natriumchlorid) (Ionen Na⁺, Cl⁻)“ /
„sodium chloride (table salt) (ions …)“. Vorschlag: „… mit {{s.name}}, Ionen {{s.ionen}}, wird elektrolysiert“.
Umgekehrt nennt `schmelze-elektroden` als erste Stelle der Seite nur „Kochsalz (Na⁺ und Cl⁻)“ ohne „Natriumchlorid“
(Regeln §2, Schreibweisen).

**K3. Drei Sätze der Seite `galvanisches-element` sind durch das Kürzen holprig.**
- „Die beiden Bleche sind die Pole: Dort liegt die Spannung.“ Die Spannung liegt zwischen den Polen. Vorschlag:
  „Zwischen ihnen liegt die Spannung.“ / „The voltage is between them.“
- „… nimmt etwas aus dem Saft die Elektronen auf. Welches, bleibt hier offen.“ „Welches“ hat kein Bezugswort mehr
  (en ist richtig: „Which particle that is“). Vorschlag: „Was genau, bleibt hier offen.“
- „Am Daniell-Element zeigt es etwa 1,1 V. Deshalb hängt im Bild ein Motor.“ „Deshalb“ bezieht sich jetzt auf die
  1,1 V. Vorschlag: den alten Satz zurück („Damit Strom fließt, hängt im Bild ein Motor im Draht.“); er verrät die
  Vermutung nicht.

**K4. `elektrolyse-abgeklemmt`: Wörter und Beschreibung.** „Zink-Stab“ und „Iod-Stab“ kommen nur in der Aufgabe vor;
die Seite sagt „Stab 1“ und „Stab 2“. Verständlich über die Bildunterschrift, besser einmal im Aufgabentext: „(Stab 1
mit Zink, Stab 2 mit Iod)“. `abnahme.md` schreibt „Pole … kehren sich um“: Das stimmt nicht und steht so auch nicht in
der App (der Zink-Stab ist vorher und nachher Minuspol, es kehren sich Elektronenrichtung, Anode und Kathode um). Nicht
so in den PR übernehmen.

**K5. Vermutungen, Kleinigkeiten.**
- Die Wahl ist nach dem Neuladen und nach dem Sprachwechsel weg; „Vergleiche mit deiner Vermutung“ setzt sie voraus.
- Englisch sind die Optionen ungleicher als deutsch; zweimal ist die zutreffende die längste (Thermit 49/44/39,
  Elektrolyse 27/21/33/27 Zeichen).
- Nur die Thermit-Optionen enden mit Punkt; ohne JavaScript steht deshalb „… bleiben übrig.. Merk dir“ (de und en).
- Bei der Daniell-Vermutung steht das Bild mit den wandernden Sulfat-Ionen direkt darunter. Bei 360 px liegt es unter
  dem Rand, auf breiten Schirmen ist es mit der Frage zu sehen.

**K6. `aluminium-gewinnen`:** „Such Aluminium in der Redoxreihe“ verweist auf ein Bild, das auf dieser Seite fehlt
(es steht in Kapitel 1). Vorschlag: die Reihe als `material` oder „(Kapitel 1)“ dazu.

**K7. `oxide-zaehlen`:** „Richtige Antwort: 1 Oxide“ / „1 oxides“ (Einheit ohne Einzahl; schon vorher so). Die Meldung
zur Gegenzahl ist in Ordnung, die Regel der Abnahme („nie … Gegenzahl“) ist strenger als nötig formuliert.

## Fachlich geprüft (richtig)

- Zink-Iod-Zelle nach der Elektrolyse: Zn → Zn²⁺ + 2 e⁻ am Zink-Stab (Anode, Minuspol), I₂ + 2 e⁻ → 2 I⁻ am anderen
  Stab; Elektronen im Draht vom Zink weg; ein kleiner Motor läuft kurz.
- Schmelzflusselektrolyse von NaCl, LiCl, MgCl₂, CaCl₂; Aluminiumoxid in der Schmelze, je O²⁻ 2 e⁻.
- Aluminium, Magnesium, Zink, Eisen in Kupferchlorid- und Silbernitrat-Lösung mit den Ionen Al³⁺, Mg²⁺, Zn²⁺, Fe²⁺.
- Zink: unedel trotz Schutzschicht; Silber edel; Aluminium bindet Sauerstoff fester als Eisen.
- Vermutungen: je genau eine zutreffende Option (Eisen nimmt den Sauerstoff; Sauerstoff geht zum Aluminium; Nagel
  rötlich; Reaktion an den Blechen; Sulfat-Ionen; Strom von außen).

## Nicht geprüft

- Alles, was der Diff `855087a..4da12b1` nicht berührt.
- Die Belege der Stoffe in `abnahme.md` (Quellen nicht geöffnet); geprüft ist nur die Chemie aus Fachwissen.
- `lernapps check`, e2e, Build. Nur `npx vp test run` lief.
- `schmelze-elektroden`, `reihe-bauen`, `hochofen-aufgaben`: neuer Text und Bild gelesen, nicht neu gelöst.
- Selbsteinschätzung: nicht mit richtigen Antworten bis zum Ergebnis; nur Auswahl, Reihenfolge, Bild, Auswertung.
- Screenreader, Dunkelmodus, Breiten über 360 px, Ziehen am Griff. Tastatur nur über ein Skript, nicht von Hand.
- Die Zählung über 300 Aufgaben nur auf Deutsch.

## Nachtrag: Nachprüfung von M1 (Stand `19d0685`)

Geprüft am 2026-12-23, nur die Generatoren, so wie die Seite zieht: `vp dev` auf Port 5218 (danach beendet), 360 px,
de und en, je Generator mehrere volle Umläufe über „Neue Aufgabe“ gezählt. Kein Quelltext geändert, nichts committet.
`npx vp test run`: 55 Tests bestehen; die Tests zählen jetzt über `taskSeeds`, also dieselben Aufgaben wie die Seite.

**M1 ist behoben.**

| Generator | gezählt (de und en gleich) | Ergebnis |
|---|---|---|
| `atome-fuer-ionen` | 240 Aufgaben, 24 verschiedene | Antwort = gegebene Zahl in 60 von 240 (25 %, vorher 43 %). Hälfte, ein Drittel, zwei Drittel je 25 %. Zink mit Silber kommt nicht vor. |
| `schmelze-produkte` | 245 Aufgaben, 49 verschiedene | Antwort = gegebene Zahl in 70 von 245 (28,6 %); Hälfte und Doppeltes je 28,6 %, das Anderthalbfache 14,3 %. Der doppelte Eintrag Aluminiumoxid ist weg, die doppelte Klammer auch („Kochsalz (Natriumchlorid), Ionen Na⁺, Cl⁻,“). |
| `oxide-zaehlen` | 268 Aufgaben, 67 verschiedene | Antworten 0/1/2/3: 64/52/76/76; die häufigste in 28,4 %. |

Kein fester Faktor und keine feste Antwort trifft öfter als in 30 %. Offen bleibt nur, was schon unter „kann später“
steht: `schmelze-produkte` liegt mit 28,6 % knapp unter der Grenze (K1, Calciumchlorid mit Cl₂ ist geblieben).

Nicht geprüft: die übrigen Änderungen von `19d0685` (Texte zu K2–K6) nur im Diff gelesen, nicht im Browser.
