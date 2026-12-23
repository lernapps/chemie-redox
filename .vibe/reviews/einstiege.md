# Einstiege: vorher und nachher (Nachtrag 4)

Erste Sätze, deutsch. Englisch ist entsprechend geändert. Wiederholungsseiten bleiben ohne Einstieg.

| Stelle | Vorher | Nachher |
|---|---|---|
| Startseite (`intro`) | Ein Stoff oder Teilchen gibt etwas ab, ein anderes nimmt es auf. | Wie wird aus schwarzem Pulver Metall, und woher kommt Batteriestrom? Du vermutest, verfolgst Versuche und löst Aufgaben. |
| Kapitel Sauerstoff | Oxidation und Reduktion als Abgabe und Aufnahme von Sauerstoff. | Aus manchem Pulver lässt sich Metall zurückholen. Dabei verfolgst du den Sauerstoff. |
| Kapitel Elektronen | Elektronenübergang, galvanisches Element und Elektrolyse. | Eine Batterie liefert Strom. Du verfolgst die Elektronen, die dabei wandern. |
| Oxidation und Reduktion | Stell dir vor, du brauchst Kupfer für einen Draht, hast aber nur ein schwarzes Pulver: Kupferoxid, eine Verbindung … | In vielen Stromkabeln steckt das Metall Kupfer. Stell dir vor, du brauchst Kupfer, hast aber nur schwarzes Pulver. |
| Edle und unedle Metalle | Zwei Schienen sollen verschweißt werden, weit weg von jeder Fabrik. | Bahnschienen lassen sich direkt an der Strecke verschweißen. Dafür zündet man ein Pulver aus Aluminium und Eisenoxid. |
| Elektronen gehen über | In der Werkstatt steht ein Glas mit blauer Kupfersulfat-Lösung. Darin sind Kupfer-Ionen (Cu²⁺) und … | Ein grauer Eisennagel liegt neben einem Glas mit blauer Flüssigkeit. Sie heißt Kupfersulfat-Lösung. |
| Das galvanische Element | Jemand steckt ein Zinkblech und ein Kupferblech in eine Zitrone und verbindet beide mit einem Voltmeter, … | Eine Zitrone kennst du aus der Küche. Jemand steckt zwei Bleche hinein, eines aus Zink, eines aus Kupfer. |
| Elektrolyse | Zink und Iod reagieren von selbst zu Zinkiodid, einem Salz. | Aus dem Metall Zink und dem Stoff Iod ist ein Salz geworden. Die beiden haben von selbst reagiert. |

## Verschoben und angepasst

- Kupfer- und Sulfat-Ionen: aus dem Einstieg nach „So erklärst du es“ (Elektronen gehen über).
- „Pole“: aus dem Einstieg nach „Das siehst du“ (galvanisches Element).
- Lernziel „Edle und unedle Metalle“ und `description`: sagen nicht mehr, dass ein Metall dem anderen den Sauerstoff
  wegnimmt. Das beantwortete die Vermutung.
- `description` galvanisches Element: ohne „Daniell-Element“, das dort noch nicht erklärt ist.

## Geprüft

- 360×800 und 360×900, de und en: Über keiner Vermutung steht die Auflösung im Text. Darunter beginnt der erste
  auflösende Text frühestens 1261 px nach der Frage (Thermit: 1856 px). Kein seitliches Scrollen.
- `vp check`, Tests (57), e2e (109 bestanden, 9 übersprungen), `lernapps check` (Hinweise zur Textmenge wie vorher).
- Nicht geprüft: Lesen durch einen Neuling (Nachtrag 4).

## Nach der Prüfung als Neuling (`einstiege-neuling.md`)

### Muss

1. Startseite: Vor der Frage stehen Kabel und Handy-Batterie.
2. Elektrolyse: Dachrinne aus Zink, Chemieraum, Salz in Wasser, Zink wieder verwenden.
3. Elektrolyse, en: keine drei Sätze mehr, die mit „The“ beginnen.
4. und 5. Hinter jeder der sechs Vermutungen (auch der zweiten beim galvanischen Element) steht eine Schranke: Bild,
   Bildunterschrift, Begriffskasten, Tabelle und Aufgaben erscheinen erst mit dem Knopf. Die Überschriften bleiben. Ein
   Link auf eine Übung öffnet die Schranke. Ohne JavaScript ist alles sichtbar. Die Sätze der Versuche verweisen nicht
   mehr auf die verdeckten Bilder. Vier Tabellen sind dafür jetzt Komponenten (`TabelleAnzeige`).

### Kann später

- Behoben: Nagel mit Ort und „kein Kochsalz“; Zitrone kürzer; Oxidation: „Es“ eindeutig, Zuschauerrolle früher, Lernziel
  klarer, en ohne doppeltes „In“; Schienen „sehr heiß“; Kapiteltexte ohne „zurückholen“, Elektron erklärt; Karten
  Oxidation und Metalle neu.
- Offen: Nagel ohne Anschluss an das Sauerstoff-Kapitel. Elektrolyse und Nagel haben noch drei bis vier Sätze vor dem
  Lernziel.

### Geprüft

- 360×800 und 1280×800, de und en, alle fünf Seiten: Vor dem Knopf steht hinter der Vermutung keine Auflösung; die
  Knöpfe öffnen alles; kein seitliches Scrollen bei 360 px; keine Fehler der Skripte in der Konsole.
- Im galvanischen Element stehen Zitronenbild, „Spannung“ und „Elektrolyt“ schon vor dem ersten Knopf. Sie nennen keine
  Reaktion.
- Nicht geprüft: erneutes Lesen durch einen Neuling.
