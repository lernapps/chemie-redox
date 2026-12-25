# Änderungen nach den Schlussprüfungen: Kapitel 1 und Kapitelübergreifendes

Berichte: `schluss-kind.md` (K) und `schluss-fach.md` (F). Funde, die nur Kapitel 2 betreffen, bearbeitet ein paralleler
Durchgang; sie stehen unten nur als Verweis.

## Schlussprüfung als Kind

| Fund | Stand | Was und warum |
|---|---|---|
| K2 Reihenfolge der Optionen | geändert | Kapitel 1: richtige Antworten bei `woher-kupfer` an 1., `wer-gewinnt` an 2., `magnesium-wasserdampf` an 4. Stelle; `kohle-kupferoxid-saetze` 1-4-5, `welche-paare` 2-3-6. Kapitel 2 hat der parallele Durchgang umgestellt. |
| K5 Recap-Linktexte als IDs | geändert | Kein Werkzeugfehler: beide `das-brauchst-du` setzen jetzt `recapTitles`. Die Liste „Kannst du das schon?“ darunter bleibt: Sie nennt dieselben Namen mit dem, was man können soll. |
| K6 Tabelle bei 360 px | geändert | Zwei Spalten „Metall + Oxid“ und „Reaktion?“. |
| K7 Definitionen edel/unedel | geändert | Unedel: „den Oxiden vieler anderer Metalle“. Edel: Beide Wörter vergleichen (Kupfer steht links von Silber). |
| K8 Hochofen | geändert | Je Formel ein Satz davor. Die Schnittzeichnung trägt jetzt die Marke „Stoff“ statt „Formel“. |
| K11 Wörter, Glossar | Kapitel 2 | Halbzelle, Spannung, Graphit stehen inzwischen im Glossar (paralleler Durchgang, im Glossar geprüft). |
| K13 `chrom-einordnen` | geändert | Silber als fünftes Metall; Startfolge Al, Cr, Ag, Cu, Fe. Tipp angepasst. |
| K15 im Versuch glüht nichts | geändert | Neue C-02 aus `origin/vorgaben` (d63e769) kopiert, Schritt 2 mit `glut: true`. |
| K16 Marke „Teilchen“, Stoffnamen | geändert | Unter den Kreisen und in den Sätzen stehen Teilchen: „Kupfer mit O“, „Kupfer-Atom“, „Eisen-Atom“, „Eisen mit O“. |
| K1, K3, K4, K9, K10, K12, K14, K17 (`redox-ohne-sauerstoff`, `elektrolyse-von-selbst`, `zelle-beschriften`), K18, K19 | Kapitel 2 | paralleler Durchgang |

## Schlussprüfung Fach

| Fund | Stand | Was und warum |
|---|---|---|
| F-P1.4 Tabelle als Versuchsergebnisse | geändert | „Kupfer + Silberoxid“ und „Magnesium + Aluminiumoxid“ gestrichen, dafür „Magnesium + Zinkoxid“. Ein Satz sagt, dass Silberoxid schon beim Erhitzen Sauerstoff abgibt (Beleg im Fachbericht, Waterhouse u. a. 2001). Die Einleitung behauptet keine Versuche mehr („Bei anderen Paaren …“). Ungeprüft für den PR: keine Tabellenzeile ist an einem Versuchsbericht belegt. |
| F-P1.5 Sicherheit, Kupferoxid-Versuch | geändert | Zeichen GHS02 und GHS09 mit Wort, auch im Text ohne JavaScript. Kupfer(II)-oxid: H400, H410, „Achtung“ (Sigma-Aldrich 450812, https://isolab.ess.washington.edu/laboratory/safety/sds/copper-ii-oxide.pdf, geöffnet). Eisenpulver: H228, „Gefahr“ (Loba Chemie, http://www.lobachemie.com/lab-chemical-msds/MSDS-IRON-REDUCED-CASNO-7439-89-04209-DE.aspx, geöffnet; je nach Korngröße und Lieferant verschieden). GHS09 aus `konzepte/daten/piktogramme/` in `VersuchZeichen.ts` ergänzt. |
| F-P1.5 Elektrolyse, Kupfersulfat | Kapitel 2 | paralleler Durchgang |
| F-P2.10 Ebenen, Oxid | geändert | `woher-kupfer`: Aussehen dem Stoff zugeschrieben. Oxid: „Verbindung eines Elements mit Sauerstoff“. Die übrigen Punkte sind Kapitel 2. |
| F-P3 Thermit-Satz, Alufolie, Hochofen-Tipp | geändert | wie vorgeschlagen |
| F-P3 `wer-gewinnt`, `woher-kupfer` lösbar aus dem Einstieg | teils | Abschnittstitel „Eisen mitten auf der Strecke“ verriet die Antwort, jetzt „Schweißen ohne Fabrik“. Sonst bleiben beide: Sie sind Vermutungen vor der Erklärung und zählen nicht in der Selbsteinschätzung. |
| F-P3 Herkunft der Komponenten | geändert | Kopfzeile in `VersuchAnzeige.vue` und `AtomBilanzAnzeige.vue`. |
| F Bildrechte, Nachweis der Zeichen | geändert | Quellen stehen im Kopf von `VersuchZeichen.ts`. Die Medienübersicht führt Pfade in Komponenten nicht (Werkzeug, für den PR). |
| F-P1.1–3, F-P2.6–9, F-P2.11, F-P3 Spaltenkopf und `elektrolyse-von-selbst` | Kapitel 2 | paralleler Durchgang |
| F „Weiter ungeprüft“ | offen | Für den PR: Produkte bei CuO + Fe und deren Aussehen, „glüht weiter durch“, Tabellenwerte, Didaktik-Literatur. |

## Nachtrag 3: von leicht nach schwer

- Oxidation und Reduktion: Magnesium und Wasserdampf, Sätze zu CuO + C, Zuordnung zweier Reaktionen, O-Atome zählen, neu
  am Ende `magnesium-brennt-weiter` (neue Lage: Magnesium brennt in CO₂, Antwort mit Begründung). Die
  Selbsteinschätzung fragt sie statt `kohlenstoff-nimmt-auf`. Texte gekürzt, damit die Aufgaben unter 350 Wörtern bleiben.
- Edle und unedle Metalle: `welche-paare` (an der Reihe ablesen) jetzt direkt nach der Reihe; „Jetzt du“: Hochofen,
  Oxide zählen, am Ende `chrom-einordnen` (neues Metall, zwei Versuche verknüpfen). `hochofen-aufgaben` übt
  Sauerstoffabgabe und -aufnahme am Inhalt der Seite, nicht das Ordnen; deshalb steht sie am Anfang und nicht am Ende.

## C-02 neu kopiert

Die bisherige Kopie entsprach bis auf Formatierung dem Vorgabenstand be78fe2; eigene Änderungen waren nur die aus diesem
Durchgang. Alle vier Dateien aus d63e769 kopiert, darauf wieder: Zeichen `ghs09` (Zeichen, Typen) und `stroke`/`width`
im Pfad. Die eigene CSS-Regel gegen schrumpfende Zeichen entfällt, die Vorgabe hat sie jetzt selbst. Bei 360 px hell und
dunkel angesehen. `GefahrAnzeige` (Kapitel 2) nutzt `ghs09` und `stroke` aus dieser Datei; `GefahrZeichen.ts` mit `ghs08`
ist seit dem neuen Stand doppelt (für den PR).
