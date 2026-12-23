# Unabhängige Prüfung der Fachabnahme (Stand `b302c30`, Branch `work`)

Geprüft wurden nur die Punkte 1, 2 und 4 aus `.vibe/reviews/fachabnahme.md`, ohne am Bau beteiligt gewesen zu sein.
Maßstab: `origin/vorgaben` (`7f43b20`), `konzepte/epic/regeln.md` und `konzepte/epic/issues/425.md`.
Kein Quelltext geändert, nichts committet.

## Wie geprüft wurde

- Entwicklungsserver auf eigenem Port (5391), Chromium, Fenster 360×800, Deutsch und Englisch.
- Je Vermutung: Frage an den oberen Rand geschoben, sichtbaren Text und Text darüber ausgelesen, Bildschirmfoto;
  Abstand der ersten auflösenden Stelle gemessen. Dasselbe noch einmal mit abgeschaltetem JavaScript.
- Übungen richtig und falsch gelöst (de, en): `zinkoxid-als-elektronen`, `reihe-bauen`, `wo-steht-chrom`,
  `welche-paare`, `edel-oder-unedel`, `oxide-zaehlen`, `aluminium-gewinnen`. Thermit-Knopf gedrückt.
  Beide Selbsteinschätzungen durchgeklickt.
- Alle YAML-Seiten, `redoxreihe.svg`, Daten und den Inhaltsleitfaden nach „oben/unten“, „über/unter“,
  „top/bottom“, „above/below“ durchsucht und jede Stelle gelesen.
- Nicht geprüft: andere Fenstergrößen, Punkte 3, 5 und 6 der Fachabnahme, `lernapps check`, Tests.

## Muss vor dem Merge

1. **Thermit, Englisch, 360×800: die Regel steht mit der Frage auf einem Bildschirm.**
   `en/sauerstoff/edle-und-unedle-metalle`: Steht „Guess: what happens to the oxygen?“ am oberen Rand, sind unten
   (ab 729 px unter der Frage) fast drei Zeilen der Deutung lesbar: „If a pair reacts, the free metal binds oxygen
   **more strongly** than the metal in“. Mit Aluminium als freiem Metall ist das die Antwort in allgemeiner Form.
   Auf Deutsch beginnt derselbe Absatz bei 785 px; die erste Zeile („Reagiert ein Paar, dann bindet das freie“) ragt
   noch ins Bild. Die Fachabnahme nennt das selbst (746/802 px), hat es aber nicht behoben. Die Auflage 2 ist damit
   für Thermit nicht erfüllt.
   Dazu passt: Der Silberoxid-Satz zwischen Knopf und Deutung („… noch schwächer als Kupfer“) bezieht sich auf die
   Tabelle, die erst der Knopf zeigt. Er steht also vor dem, worauf er sich bezieht.

Sonst kein Fund, der den Merge aufhält. Bestätigt:

- **(1) Brücke:** Die Tabelle „eine Reaktion, zwei Blickweisen“ zeigt CuO + Fe → Cu + FeO beide Male, mit
  Cu²⁺ + 2 e⁻ → Cu, Fe → Fe²⁺ + 2 e⁻ und „O²⁻ bleibt, wie es ist“. Fachlich richtig, Ladungen und Atome stimmen.
  Die Tabelle passt bei 360 px ohne Querrollen (328 px breit). Der Kasten heißt „Nehmer und Geber: Was wird
  übergeben?“ und sagt klar: Eisen wird beide Male oxidiert, als Nehmer von O und als Geber von e⁻. Die Wendung
  „Die Rollen drehen sich“ kommt in `src/` nicht mehr vor. Die Übung `zinkoxid-als-elektronen` (ZnO + Mg) ist die
  erste der Seite und steht in der Selbsteinschätzung; richtig (Zn²⁺ reduziert, Mg oxidiert, O²⁻ unverändert) gibt
  „Richtig!“, falsch gibt einen Hinweis ohne Ergebnis. Dieselbe Reaktion kennen die Lernenden aus Kapitel 1
  (`teilvorgaenge`, Reaktion A).
- **(2) Mit JavaScript, 360×800, de und en:** Über keiner der sechs Fragen steht die Antwort. Auf demselben
  Bildschirm steht außer bei Thermit (oben) nichts Auflösendes:

  | Vermutung | auf demselben Bildschirm | erste auflösende Stelle (px unter der Frage, de / en) |
  |---|---|---|
  | Kupferoxid | Versuch bei Schritt 1, Gefahrzeichen | 1328 / 1328 (Bildzeile „Eisenoxid“) |
  | Thermit | Knopf, Silberoxid-Satz, Anfang der Deutung | Ausgang nur nach Knopfdruck; Regel 785 / 729 |
  | Nagel | Versuch bei Schritt 1, Gefahrzeichen | 1147 / 1110 (Bild mit Belag) |
  | Zitrone | Voltmeter-Satz, Bild | 849 / 821 (Bildzeile), 1308 / 1280 (Deutung) |
  | Daniell | Gefahrenkasten | 1125 / 1125 (Bild) |
  | Elektrolyse | Gefahrenkasten | 1260 / 1248 („Spannungsquelle“) |

- **(4) Redoxreihe:** Überall „edel oben, unedel unten“: Bild (Au oben, Mg unten, Pfeil „O“ nach unten), Bildzeilen
  und `alt`, Fließtext, `reihe-bauen`, `wo-steht-chrom`, `welche-paare`, `oxide-zaehlen` (Tipp, Fehlermeldung,
  Schritte), `edel-oder-unedel`, `aluminium-gewinnen`, Selbsteinschätzung, `redoxreihe.yaml`, Inhaltsleitfaden.
  „über“ heißt durchgehend edler, „unter“ unedler; „nimmt den Oxiden der Metalle über ihm den Sauerstoff weg“ ist
  fachlich richtig. Keine Stelle mit der alten Richtung gefunden, de und en. Im Browser: die Reihenfolge
  Kupfer, Eisen, Zink und Silber, Kupfer, Eisen, Chrom, Aluminium gibt „Richtig!“, die umgekehrte nicht.

## Kann später

1. **Ohne JavaScript steht die Auflösung bei allen sechs Vermutungen auf dem Bildschirm der Frage** (360×800, de
   und en). Die `nojs`-Texte der Versuche folgen direkt: Thermit „flüssiges Eisen fließt heraus“ 209 px unter der
   Frage, Nagel „rötlichen Belag“ 227 / 209 px, Kupferoxid „rötliches Metall“ 227 / 191 px, Daniell „Sulfat-Ionen
   wandern … zum Zink“ 268 px, Elektrolyse „Spannungsquelle“ 351 / 315 px, Zitrone 521 px. Die Fachabnahme hat nur
   mit JavaScript gemessen. Gilt die Auflage auch für die Fassung ohne JavaScript, gehört dieser Punkt nach oben;
   das entscheidet der Auftraggeber.
2. **Zitrone ist knapp:** Die Bildzeile „Die Zitrone ist nur die Flüssigkeit, die leitet“ schließt die erste Option
   aus und beginnt 849 px (de) und 821 px (en) unter der Frage, also 49 und 21 px unter dem Bildschirmrand. Die
   Tabelle der Fachabnahme nennt nur 1297 px und übersieht diese Zeile. Auf einem etwas höheren Fenster ist sie
   sichtbar.
3. **Thermit ist schon eine Seite früher beantwortet:** `sauerstoff/oxidation-und-reduktion`, Übung
   `teilvorgaenge` (auch in der Selbsteinschätzung), nennt „B: Fe₂O₃ + 2 Al → Al₂O₃ + 2 Fe“. Wer der Reihe nach
   lernt, kennt die Antwort der Vermutung. Nicht auf derselben Seite, deshalb hier.
4. **Thermit-Knopf löst nur halb auf:** Nach dem Druck steht „flüssiges Eisen fließt heraus“. Wohin der Sauerstoff
   geht (die Frage), sagt erst die Definition „Thermit-Verfahren“ etwa 2800 px weiter unten.
5. **Elektrolyse, Überschrift:** Der Seitentitel „Elektrolyse“ steht über der Frage „Wie bekommst du Zink und Iod
   zurück?“. Wer das Wort kennt, hat einen Hinweis auf Strom. Kaum vermeidbar.
6. **Denkaufforderungen ohne Vermutungskasten** („Überlege zuerst …“): Bei der Elektrolyse steht das Bild mit der
   Antwort 323 / 295 px unter „Welche Ionen wandern zum Minuspol?“. Das ist nach dem Versuch und aus der
   Beobachtung ableitbar, also keine Vermutung vor einem Versuch; nur zur Kenntnis.
7. **Übung `zinkoxid-als-elektronen`, Option „Ohne das O²⁻ gäbe es hier keine Redoxreaktion“:** als falsch
   gewertet, aber doppeldeutig. Ohne Oxid-Ionen gäbe es „hier“ kein Zinkoxid; wer genau liest, kann sie für richtig
   halten. Gemeint ist: Redox braucht keinen Sauerstoff.
8. **Brücke, Tabelle:** Links „Das O wandert zum Eisen“, rechts „O²⁻ bleibt, wie es ist“. „Bleibt“ meint die
   Ladung, nicht den Ort; ein Wort wie „unverändert“ (so in der Übung) wäre eindeutiger.
9. **`oxide-zaehlen`, Lösungsschritt** „Metalle über Zn: 2.“ meint „von den drei genannten“. Bei einem Oxid steht
   „1 Oxide“ (Einheit ohne Einzahl, Plattform).
10. **`reihe-bauen`:** Die Aufgabe startet (in beiden Läufen) in der Folge Zink, Eisen, Kupfer, also genau
    umgekehrt zur Lösung. Wer die alte Richtung im Kopf hat und sofort prüft, liest „Bringe zuerst die Einträge in
    die richtige Reihenfolge“ statt des Tipps zur Richtung.
