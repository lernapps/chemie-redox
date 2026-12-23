# Fachabnahme von `6e30de7`: Funde und Änderungen

Behoben von der bauenden Seite; keine unabhängige Nachprüfung.

## 1 Brücke von Sauerstoff zu Elektronen

`elektronen/elektronenuebergang`: CuO + Fe → Cu + FeO steht in einer Tabelle beide Male (Sauerstoffübergabe; Cu²⁺ + 2 e⁻ →
Cu, Fe → Fe²⁺ + 2 e⁻, O²⁻ bleibt). Neue Übung `zinkoxid-als-elektronen` (ZnO + Mg, auch in der Selbsteinschätzung).
„Die Rollen drehen sich“ heißt jetzt „Nehmer und Geber: Was wird übergeben?“: Eisen wird beide Male oxidiert, als Nehmer von
O und als Geber von e⁻.

## 2 Vermutungen

- Thermit: Ergebnis, Bild und Tabelle „Metall + Oxid“ erst nach Knopfdruck (`VersuchAufdecken`); die Definition steht
  weiter unten bei der Redoxreihe.
- Daniell: neuer Gefahrenkasten zwischen Frage und Bild.
- Elektrolyse: Gefahrenkasten vor der Versuchsbeschreibung mit „Spannungsquelle“.

Alle sechs bei 360×800 (de, en) im Browser, Frage am oberen Rand; Abstand bis zur ersten auflösenden Stelle:

| Vermutung | auf demselben Bildschirm | Auflösung ab (px unter der Frage) |
|---|---|---|
| Kupferoxid | Versuch bei Schritt 1, Gefahrzeichen | 1343 (Bildzeile) |
| Thermit | Knopf, Silberoxid-Satz, Überschrift der Deutung; bei en auch die allgemeine Regel „bindet stärker“ (ab 746, de ab 802) | Ausgang nur nach Knopfdruck |
| Nagel | Versuch bei Schritt 1, Gefahrzeichen | 1379 |
| Zitrone | Voltmeter-Satz, Bild der Zitrone | 1297 |
| Daniell | Gefahrenkasten | 1102 (Bild) |
| Elektrolyse | Gefahrenkasten | 1265 |

Über den Fragen steht in keinem Fall eine der gesuchten Stellen. Die PR-Angabe zu „breiten Schirmen“ ist berichtigt. Auf
anderen Fenstergrößen wurde nicht gemessen.

## 3 Gefahrzeichen

Beide Blätter beschreiben die Lösung 0,1 mol/L, nicht den Feststoff (geöffnet):

- Kupfersulfat, ITW/Panreac 181271, überarbeitet 25.05.2023: GHS07, GHS09, Achtung, H319, H410.
  https://www.itwreagents.com/download_file/sds/181271/de/sds_181271_de.pdf
- Zinksulfat, Neofroxx LC-10664, 15.12.2025: GHS07, GHS09, Achtung, H319, H411.
  https://shop.neofroxx.com/msds/DE/MSDS_LC-10664_DE_de.pdf

Nagel-Seite: Konzentration genannt, GHS05 entfällt, Reste sammeln. Daniell-Seite: beide Lösungen mit Zeichen, Reste sammeln.
GHS09 war schon im Repo.

## 4 Redoxreihe

Edel oben, unedel unten: Bild (senkrecht), `reihe-bauen`, `wo-steht-chrom`, Rückmeldungen, Tipps, Schritte, `alt`.

## 5 Zitronenbatterie

Sie kommt vor (`galvanisches-element`, Einstieg und Bild): Zink gibt Elektronen ab, Kupfer wird nicht verbraucht, was aus dem
Saft sie aufnimmt, bleibt offen, gemessen wird mit dem Voltmeter. Keine Änderung.

## 6 `elektrolyse-abgeklemmt`

Jetzt „Stab 1 ist mit Zink belegt, um Stab 2 ist noch braunes Iod in der Lösung“; Aussagen nennen Stab 1 und Stab 2.

## Prüfstand

`vp check`, 56 Tests, `lernapps check` (zwei Hinweise `explainer-text-load`: Textblöcke in Folge), e2e 109 bestanden und 9
übersprungen (vorhandenes Chromium, vorübergehende Konfiguration). Browser 360×800 de und en: keine Seite breiter als 360 px.
Kein neuer Generator.
