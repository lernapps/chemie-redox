# Nachprüfung zu `b302c30` (Punkte 3, 5, 6 und geänderte Seiten)

Geprüft ohne Mitbau. Bau in einen Ordner außerhalb des Repos, eigener Port, Chromium 360×800, de und en. Außer diesem
Bericht nichts geändert, nichts committet.

## muss

- `src/elektronen/elektronenuebergang.yaml`, Absatz „Zurück zum Kupferoxid und Eisen“, de und en: „Oxide bestehen aus
  Ionen“ ist so allgemein falsch. CO und CO₂ (Kapitel 1, Hochofen) sind Oxide aus Molekülen. Vorschlag: „Metalloxide wie
  diese bestehen aus Ionen“ / “Metal oxides like these consist of ions”.

## kann später

- `elektronenuebergang`: „Elektronen gehen nur an Ionen edlerer Metalle.“ Es fehlt, edler als was, und bei der Elektrolyse
  nimmt auch Zn²⁺ Elektronen auf. Vorschlag: „Von selbst gibt ein Metall Elektronen nur an Ionen edlerer Metalle ab.“
- `galvanisches-element`, Bildzeile der Zitrone (schon vor `b302c30`): „nur die Flüssigkeit, die leitet“ passt nicht ganz zur
  Deutung darunter, nach der etwas aus dem Saft die Elektronen aufnimmt. „nur“ streichen.
- `galvanisches-element`: „Ein Voltmeter zeigt hier etwa 1,1 V. Im Bild treibt der Strom einen Motor.“ Die 1,1 V gelten ohne
  Verbraucher; der Satz dazu ist weggefallen. Etwa: „Ohne Motor zeigt ein Voltmeter etwa 1,1 V.“
- `elektrolyse`, Gefahrenkasten (Kasten nur verschoben): Er beschreibt festes Zinkiodid, der Versuch nutzt eine Lösung ohne
  genannte Konzentration. An einem Datenblatt für die Lösung nicht geprüft.
- `edle-und-unedle-metalle`: Die Überschrift der aufgedeckten Tabelle steht mittig, die anderen Tabellen links.

## Geprüft, ohne Fund

**(3) Gefahrzeichen.** Beide Datenblätter heute heruntergeladen und gelesen. Beide gelten für die Lösung, nicht den Feststoff.

| Blatt | Produkt | Einstufung |
|---|---|---|
| ITW 181271, 25.05.2023 | Kupfer(II)-sulfat 0,1 mol/l (Pentahydrat >2,5–<3 %) | GHS07, GHS09, Achtung, H319, H410 |
| Neofroxx LC-10664, 15.12.2025 | Zinksulfat-Maßlösung 0,1 M (Heptahydrat 1–<5 %) | GHS07, GHS09, Achtung, H319, H411 |

Zeichen und Texte auf Daniell- und Nagel-Seite (sichtbar und ohne JavaScript im Quelltext, de und en) stimmen damit überein.
„Reste sammeln, nicht in den Ausguss“ passt: beide Blätter verbieten die Kanalisation (Abschnitt 13).

**(5) Zitronenbatterie.** Sie kommt vor. Zink gibt Elektronen ab und geht als Zn²⁺ in den Saft, Kupfer wird nicht verbraucht,
gemessen wird mit dem Voltmeter. Richtig.

**(6) `elektrolyse-abgeklemmt`.** Passt zum Seitentext: an Stab 2 wird die Lösung braun und sinkt, die Aufgabe sagt „um Stab 2
ist noch braunes Iod in der Lösung“. Stab 1 und Stab 2 wie im Bild. Im Browser angekreuzt und geprüft: Rückmeldung erscheint
in beiden Sprachen.

**Geänderte Seiten** (`edle-und-unedle-metalle`, `elektronenuebergang`, `galvanisches-element`, `elektrolyse`): keine Seite
breiter als 360 px, auch mit aufgeklapptem KI-Tutor auf `elektrolyse`. Redoxreihe wird geladen (220×344), Richtung in Bild,
Texten, `ordering` und Rückmeldungen einheitlich edel oben. „Versuche ansehen“ deckt Bild und Tabelle auf. Die neue Übung
`zinkoxid-als-elektronen` ist fachlich richtig. In der Konsole eine 404-Meldung auf der ersten geladenen Seite (Datei nicht
ermittelt).

Nicht geprüft: Testlauf (`vp check`, Tests, `lernapps check`, e2e), Dunkelmodus, Durchlauf der Selbsteinschätzung, andere
Fenstergrößen.
