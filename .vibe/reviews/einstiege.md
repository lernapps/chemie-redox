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

## Zweite Runde (sieben Punkte, de und en)

1. Galvanisches Element: Am Kupfer steht jetzt das Teilchen (Oxonium-Ionen, Gleichung), Oxonium-Ion erklärt und im
   Glossar. „Was, bleibt offen“ entfällt. Andere Stellen mit „etwas aus dem Saft“ gab es in der App nicht; Leitfaden
   angeglichen.
2. Oxidation und Reduktion: neuer Einstieg im vorgegebenen Wortlaut. Der Abschnittstitel „Schwarz rein, Rot raus“
   verriet das Ergebnis und heißt jetzt „Ein schwarzes Pulver“.
3. Startseite (`intro`): neuer Wortlaut. Offen: Sie steht auch als „Worum geht es?“ über dem ersten Einstieg und sagt
   dort, dass man Kupfer aus schwarzem Pulver gewinnt. Die Vermutung (wer nimmt den Sauerstoff?) verrät sie nicht.
4. `teilvorgaenge`, Reaktion B: PbO + H₂ → Pb + H₂O statt Fe₂O₃ + 2 Al.
5. CuO-Modell: „stark vereinfacht“ ergänzt.
6. Gleiche Knöpfe: Auf allen fünf Seiten standen hinter jeder Schranke gleiche Knöpfe. Die weiteren heißen jetzt nach
   ihrem Abschnitt („„Das siehst du“ öffnen“).
7. Elektrolyse: Iod erklärt („einem dunklen, festen Stoff“), ohne „Im Chemieraum“.

Damit die Seite „Das galvanische Element“ unter 350 Wörtern bleibt, sind dort einige Sätze gekürzt.

Geprüft bei 360×800, de und en: Vor dem Knopf steht nichts von Oxonium; die Knöpfe sind verschieden.

### Quellen zu 1 (Reaktion am Kupfer)

- Geöffnet: J. Goodisman, Observations on Lemon Cells, J. Chem. Educ. 78 (2001) 516, freie Fassung Syracuse University
  (surface.syr.edu/che/2; gelesen als Kopie unter files.backyardbrains.com): H⁺ wird reduziert, nicht O₂ (Spannung nahe
  1 V, Gasblasen beim Betrieb).
- Geöffnet: Uni Göttingen, Unterrichtsmaterialien, exp_neu.php?id=2026: Wasserstoff-Ionen; Luftsauerstoff nicht erwähnt.
  Dort, material/11-12/V11-289.pdf: „das Zink oxidiert und der Luftsauerstoff reduziert“.
- Geöffnet (Zusammenfassung des Abrufs): comsol.com, Modell der Zitronenbatterie: in Ruhe Sauerstoffreduktion, unter
  Last Wasserstoff, sobald der Sauerstoff verbraucht ist.
- Nicht offen: CHEMKON 2013 (doi 10.1002/ckon.201310199, HTTP 403); nur Suchtreffer: Hauptreaktion am Kupfer sei die
  Sauerstoffreduktion. „Nochmal Zitronenbatterie“ (pedocs, 2018): Abruf gescheitert (503, Verbindungsabbruch).
- Folge: Der Wortlaut ist das übliche Schulmodell. Für die Messung mit dem Voltmeter (fast kein Strom) ist er
  umstritten: Dort reagiert wohl vor allem Luftsauerstoff. Vor der Veröffentlichung fachlich entscheiden.
