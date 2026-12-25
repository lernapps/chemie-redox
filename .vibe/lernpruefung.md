# Lernprüfung: Redoxreaktionen (lernapps/apps#425)

Stand `81c6058` (Branch `work`), geprüft am 2026-12-23 von einem Agenten, der nicht mitgebaut hat. Nichts geändert.
Vorgehen: App mit `npm run dev` gestartet, alle sieben Seiten auf Deutsch bei 360 px (Bilder bei 640 px) gelesen, alle
27 Übungen gelöst (jede richtig und mindestens einmal falsch, die Generatoren mit mehreren Aufgaben), Selbsteinschätzung
Kapitel 1 durchlaufen, die englische Fassung aller Seiten gelesen. Erst danach die Quelldateien.

## Urteil je Kapitel

**Kapitel 1 · Sauerstoff wechselt den Partner: lernbar, mit zwei Schwächen.**
Die Seite „Oxidation und Reduktion“ ist die beste der App: Vermutung, Versuch, Tabelle, Modell, Bilanz, dann sechs
Übungen, die von einer neuen Reaktion bis zum Begründen sauber steigen. Die Rückmeldungen fragen zurück statt zu
verraten. „Edle und unedle Metalle“ trägt zwei Themen (Redoxreihe und Hochofen mit drei Gleichungen und fünf neuen
Wörtern). Die Reihe wird gezeigt, nicht aus der Tabelle gebaut, und die Schlussaufgabe mit Chrom ist durch ihre
Startfolge halb gelöst. Das Kapitel endet deshalb schwächer, als es gedacht ist.

**Kapitel 2 · Elektronen wechseln den Partner: lernbar, aber zwei Rechenaufgaben hängen in der Luft.**
Der Modellwechsel (Befund ohne Sauerstoff, „Die Rollen drehen sich“) gelingt. „Das galvanische Element“ steigt gut und
endet mit einer echten Übertragung (Kupfer-Silber-Zelle). Die beiden Generatoren (`atome-fuer-ionen`,
`schmelze-produkte`) verlangen ein Abzählen von Elektronen bei ungleichen Ladungen, das keine Seite vormacht; wer
scheitert, bekommt „Lies dazu noch einmal auf dieser Seite nach“ und als Lösung nur eine Zahl. Zwei
Einstiegsaufgaben beantwortet schon die Überschrift.

## Tabelle 1: Lernziel, Erklärung, Übung

| Lernziel („Ich kann …“) | wo erklärt | wo geübt | Lücke |
|---|---|---|---|
| Oxidation und Reduktion als Aufnahme und Abgabe von Sauerstoff beschreiben | `sauerstoff/oxidation-und-reduktion`: Versuch, Tabelle, C-06, Definitionen, Merke | `magnesium-wasserdampf`, `kohle-kupferoxid-saetze`, `teilvorgaenge`, `kohlenstoff-nimmt-auf`, `magnesium-brennt-weiter` | keine. Die Atom-Bilanz (C-04) wird nur gezeigt; `kohlenstoff-nimmt-auf` übt das Zählen mit. |
| Metalle nach ihrer Reaktionsfähigkeit mit Sauerstoff in edle und unedle ordnen | `sauerstoff/edle-und-unedle-metalle`: Ergebnistabelle, Bild der Reihe, drei Definitionen | `welche-paare`, `oxide-zaehlen`, `chrom-einordnen` | Geübt wird nur die Richtung in der Reihe. Keine Übung fragt, ob ein Metall edel oder unedel ist und woran man das erkennt; die Grenze zwischen Eisen und Kupfer wird gesetzt, nicht begründet. Der Kasten zur Alufolie (unedel, wirkt edel) wird im Kapitel nicht geübt, erst in Kapitel 2 als Ablenker. |
| (Teilziel) Eisengewinnung im Hochofen als Redoxreaktion beschreiben | dieselbe Seite: Text, Bild, drei Gleichungen | `hochofen-aufgaben` | erklärt und einmal geübt; die drei Gleichungen selbst braucht keine Übung. |
| Eine Redoxreaktion als Übertragung von Elektronen zwischen Teilchen beschreiben | `elektronen/elektronenuebergang`: Versuch, C-06, Teilgleichungen, Definitionen, Tabelle | `kupfer-in-silberloesung`, `rollen-zink-kupfer`, `redox-ohne-sauerstoff`, `atome-fuer-ionen` | **verlangt, nie erklärt:** Elektronen abzählen bei ungleichen Ladungen (2 Ag⁺ je Cu, 3 Cu²⁺ je 2 Al). Die Seite zeigt nur 2 e⁻ gegen 2 e⁻. `redox-ohne-sauerstoff` braucht die Ionen in NaCl, die nirgends stehen (Recap nennt nur den Satz). |
| Erklären, wie im galvanischen Element chemische Energie in elektrische umgewandelt wird | `elektronen/galvanisches-element`: Zitrone, Daniell-Bild, Teilgleichungen, sechs Definitionen | `wer-wandert-im-daniell`, `weg-elektron`, `magnesium-kupfer`, `batterie-saetze`, `zelle-beschriften` | keine. Erklärt, aber nicht geübt: die Zitronenbatterie selbst und der Wert 1,1 V (beides in Ordnung). |
| Die Elektrolyse einer Salzlösung oder -schmelze als erzwungene Redoxreaktion beschreiben | `elektronen/elektrolyse`: Versuch, Bild, Teilgleichungen, Vergleichstabelle, Merke | `schmelze-elektroden`, `aluminium-gewinnen`, `schmelze-produkte`, `elektrolyse-abgeklemmt` | **verlangt, nie erklärt:** Mengen an beiden Polen über Elektronen verrechnen (`schmelze-produkte`), dazu O²⁻ → O₂ und die Elemente Lanthan und Cer. Erklärt, nicht geübt: die Elektrolyse der Lösung (Zinkiodid) kommt in den Übungen nur in der letzten Aufgabe vor. |
| Voraussetzungen (Recap, zwei Seiten) | nur die „Ich kann“-Sätze mit Link auf die Lernlandkarte | keine | wie die Plattform es vorsieht; siehe Fund 9. |

Steht die Lösung auf derselben Seite? Bei keiner Übung wörtlich. Ablesbar aus der Seite ohne Denken: die zwei
Einstiege unter Fund 3; `weg-elektron` lässt sich am Daniell-Bild ablesen (als erste Übung nach der Erklärung in
Ordnung). Raten: `redox-ohne-sauerstoff` (wahr/falsch) ist die einzige Übung mit 50 %.

## Tabelle 2: Schwierigkeit, in der Reihenfolge der Seite

**Kapitel 1**

| Seite | Übung | Stufe | Begründung |
|---|---|---|---|
| oxidation-und-reduktion | `woher-kupfer` (Einstieg) | leicht | Vermutung; „Wärme der Flamme“ scheidet sofort aus, die beiden anderen muss man abwägen. |
| | `magnesium-wasserdampf` | leicht | Neue Reaktion, ein Schritt; Wasser als Geber bricht „Oxid heißt oxidiert“. |
| | `kohle-kupferoxid-saetze` | mittel | Sechs Sätze, beide Richtungen, zwei Fallen. |
| | `teilvorgaenge` | mittel | Zwei Reaktionen, umgedrehte Vorgänge als Ablenker. |
| | `kohlenstoff-nimmt-auf` | mittel | Zwei Schritte: oxidierten Stoff finden, mit Koeffizienten zählen. |
| | `magnesium-brennt-weiter` | schwer | Neue Lage (Gas gibt Sauerstoff ab), Antwort mit Begründung. |
| edle-und-unedle-metalle | `wer-gewinnt` (Einstieg) | leicht | Vermutung; „Schienen schweißen“ legt Eisen nahe, die vorige Seite schließt „ist weg“ aus. |
| | `welche-paare` | leicht | Sechs Paare in der Reihe nachsehen; ohne die Reihe nicht lösbar. |
| | `hochofen-aufgaben` | mittel | Vier Rollen, sechs Angebote, verbindet Hochofen mit Seite 1. |
| | `oxide-zaehlen` (Generator) | leicht | Dieselbe Handlung wie `welche-paare`, dreimal; bei Silber und Magnesium genügt ein Blick. Leichter als die Übung davor. |
| | `chrom-einordnen` | mittel (gedacht: schwer) | Zwei neue Versuche einbauen; in der Startfolge stehen Aluminium und Chrom aber schon richtig, zu drehen sind nur Silber, Kupfer, Eisen. |

**Kapitel 2**

| Seite | Übung | Stufe | Begründung |
|---|---|---|---|
| elektronenuebergang | `was-wird-aus-dem-nagel` (Einstieg) | trivial | Die Überschrift darüber heißt „Ein Nagel wird rot“. |
| | `kupfer-in-silberloesung` | mittel | Neues Paar, Richtung und Teilchen der Teilgleichung wählen. |
| | `rollen-zink-kupfer` | mittel | Vier Begriffe, davon zwei gegen die Intuition (Reduktionsmittel). |
| | `redox-ohne-sauerstoff` | mittel | Gute Falle, aber wahr/falsch; die Ionen in NaCl muss man mitbringen. |
| | `atome-fuer-ionen` (Generator) | leicht bis schwer | Bei gleicher Ladung (ein Viertel der Aufgaben) nur die Zahl abschreiben; sonst zwei Schritte mit Verhältnis 2:1, 3:1 oder 3:2. Sprung: Kein Beispiel davor. |
| galvanisches-element | `zitrone-vermuten` (Einstieg) | leicht | „Das Voltmeter“ scheidet aus; „Strom gespeichert“ ist eine echte Fehlvorstellung. |
| | `wer-wandert-im-daniell` (Vermutung) | mittel | Ladungsausgleich überlegen, vier glaubhafte Angebote. |
| | `weg-elektron` | leicht | Fünf Stationen, am Bild ablesbar; prüft „durch den Draht“. |
| | `magnesium-kupfer` | mittel | Anderes Metall, Redoxreihe aus Kapitel 1 anwenden. |
| | `batterie-saetze` | mittel | Vier Sätze, zwei Fehlvorstellungen. |
| | `zelle-beschriften` | schwer | Neue Zelle, fünf Stellen, Kupfer wechselt die Rolle. |
| elektrolyse | `rueckwaerts-vermuten` (Einstieg) | trivial | Überschrift „Rückwärts mit Gewalt“, der Satz davor („was Strom dabei tut“) und das Ende der vorigen Seite nennen die Antwort. |
| | `schmelze-elektroden` | mittel | Neues Salz, Pol, Elektrode und Teilgleichung verbinden. |
| | `aluminium-gewinnen` | mittel | Begründung; drei Ablenker fallen mit Wissen aus beiden Kapiteln. |
| | `schmelze-produkte` (Generator) | schwer, teils über der Stufe | Drei Schritte ohne Beispiel; Lanthan, Cer und O²⁻ → O₂ sind neu. Sprung nach zwei mittleren Aufgaben. |
| | `elektrolyse-abgeklemmt` | schwer | Vorhersage mit Begründung, verbindet beide Seiten. |

Kapitel ohne schwierigen Schluss: keines; Kapitel 1 endet aber nur dem Plan nach schwer (Fund 4). Triviale Übungen:
zwei (Fund 3). Sprünge: zwei (Funde 1, 2). Über der Zielstufe: Teile von `schmelze-produkte` (Fund 1).

## Funde: muss vor dem Merge

**1. `schmelze-produkte` verlangt eine Rechnung, die die Seite nie zeigt, mit Stoffen, die niemand kennt.**
- Datei: `src/elektronen/elektrolyse.yaml` (Block `schmelze-produkte`, ab Zeile 225), `src/data/schmelzen.yaml`.
- Beleg: „Eine Schmelze aus Cerchlorid (Ce³⁺, Cl⁻) wird elektrolysiert. Am Minuspol entstehen 24 Cer-Atome. Wie viele
  Cl₂-Moleküle entstehen am Pluspol?“ (Antwort 36). Die Seite zeigt nur Zn²⁺ + 2 I⁻ → Zn + I₂, also 2 e⁻ gegen 2 e⁻.
  Auf 24, 12 und 8 antwortet die App: „Lies dazu noch einmal auf dieser Seite nach.“ Dort steht nichts dazu. „Lösung“
  zeigt nur „Richtige Antwort: 36 Moleküle“. Lanthan und Cer kommen sonst nirgends vor; der Kommentar in
  `schmelzen.yaml` sagt, sie seien da, damit „kein Rechenmuster öfter als in 30 %“ trifft. Bei Aluminiumoxid fragt die
  Aufgabe nach O₂-Molekülen am Pluspol, der Text darüber sagt, der Sauerstoff reagiere dort gleich mit dem Kohlenstoff
  weiter; O²⁻ → O₂ mit 4 e⁻ steht nirgends.
- Vorschlag: Vor die Übung ein durchgerechnetes Beispiel mit ungleichen Zahlen (etwa Magnesiumchlorid: ein Mg²⁺ braucht
  2 e⁻, zwei Cl⁻ geben 2 e⁻ für ein Cl₂) in drei Zeilen. Lanthan- und Cerchlorid durch bekannte Salze ersetzen
  (Aluminiumchlorid, Calciumchlorid, Kaliumbromid) und die 30-%-Grenze über die Mengen statt über exotische Stoffe
  halten. Aluminiumoxid streichen oder nach CO₂ nicht fragen. `steps` ergänzen (der Block kann es), damit „Lösung“ den
  Weg zeigt: Elektronen am Minuspol, Elektronen je Molekül, teilen.

**2. `atome-fuer-ionen`: Abzählen bei ungleichen Ladungen ohne Beispiel und ohne Lösungsweg.**
- Datei: `src/elektronen/elektronenuebergang.yaml` (Block `atome-fuer-ionen`, ab Zeile 282).
- Beleg: „Ein Stück Aluminium steht in einer Lösung mit Cu²⁺. Es entstehen 12 Kupfer-Atome. Wie viele Aluminium-Atome
  haben dafür Elektronen abgegeben?“ Die Seite zeigt nur Fe + Cu²⁺ (je 2 e⁻). Eine falsche Zahl außerhalb der drei
  vorgesehenen Fehler bekommt „Lies dazu noch einmal auf dieser Seite nach.“; „Lösung“ zeigt nur die Zahl. In einem
  Viertel der Aufgaben (gleiche Ladung) ist die Antwort die gegebene Zahl.
- Vorschlag: Nach der Tabelle „Metall in Salzlösung“ die Zeile Kupfer und Ag⁺ ausschreiben: ein Kupfer-Atom gibt
  2 e⁻, ein Ag⁺ nimmt 1 e⁻, also zwei Silber-Ionen je Kupfer-Atom (Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag). `steps` ergänzen. Das
  ist zugleich das fehlende Beispiel zwischen Erklärung und Übung.

**3. Zwei Einstiegsaufgaben sind trivial: Die Überschrift nennt die Antwort.**
- Dateien: `src/elektronen/elektronenuebergang.yaml` (Abschnitt `einstieg`, Titel „Ein Nagel wird rot“ / „A nail turns
  reddish“, Übung `was-wird-aus-dem-nagel`); `src/elektronen/elektrolyse.yaml` (Titel „Rückwärts mit Gewalt“, Satz „Am
  Ende dieser Seite kannst du sagen, was Strom dabei tut.“, Übung `rueckwaerts-vermuten`). Dazu endet die Seite davor
  mit „Geht es auch andersherum, Strom hineinstecken?“.
- Beleg: Regeln §4 („Keine trivialen Aufgaben“), `exercise-needs-the-page` („not even the opening one“). In Kapitel 1
  wurde derselbe Fehler schon behoben („Eisen mitten auf der Strecke“ → „Schweißen ohne Fabrik“).
- Vorschlag: Titel ohne Ergebnis („Ein Nagel im blauen Glas“, „Das Salz ist da, das Metall fehlt“); im Einstieg der
  Elektrolyse „was Strom dabei tut“ durch das Ziel ohne das Mittel ersetzen („wie man die Reaktion umkehrt“). Bei
  `rueckwaerts-vermuten` einen glaubhaften dritten Weg anbieten (etwa „erhitzen, bis es sich zersetzt“).

**4. `chrom-einordnen`: Die Schlussaufgabe von Kapitel 1 ist in der Startfolge halb gelöst.**
- Datei: `src/sauerstoff/edle-und-unedle-metalle.yaml` (Block `chrom-einordnen`).
- Beleg: Start auf der Seite, zweimal geladen, auch englisch: Aluminium, Chrom, Silber, Kupfer, Eisen. Richtig ist
  Aluminium, Chrom, Eisen, Kupfer, Silber. Die zwei neuen Versuche mit Chrom braucht man also nicht: Es genügt, die
  drei letzten nach dem Bild der Reihe zu drehen. (In der Selbsteinschätzung startet dieselbe Aufgabe mit Aluminium,
  Eisen, Chrom, Kupfer, Silber; dort stimmt es.) Damit hat Kapitel 1 keinen wirklich schwierigen Schluss
  (Nachtrag 3 der Regeln).
- Vorschlag: Eine Startfolge, in der Chrom falsch steht, oder besser ein sechstes Metall dazu (Zink mit einem dritten
  Versuch „Chrom nimmt Zinkoxid den Sauerstoff nicht weg“), sodass man Chrom wirklich zwischen zwei bekannte Metalle
  setzen muss. Danach auf der Seite nachsehen, wie die Plattform mischt.

## Funde: kann später

**5. Die Redoxreihe wird gezeigt, nicht gebaut.** `src/sauerstoff/edle-und-unedle-metalle.yaml`, Abschnitt `deutung`.
Nach der Tabelle mit sechs Versuchen steht sofort das fertige Bild mit sieben Metallen. Magnesium vor Aluminium und der
Platz von Gold folgen aus keinem gezeigten Versuch. Plan und Leitfaden wollen „aus Versuchsergebnissen die Reihe
bauen“. Vorschlag: vor dem Bild eine kleine Übung („Kupfer + Eisenoxid: nein. Wer bindet Sauerstoff stärker?“) oder
ein `ordering` mit drei Metallen aus der Tabelle; ein Satz, woher Gold und Magnesium ihren Platz haben.

**6. Edel oder unedel wird nie abgefragt.** Dieselbe Seite. Das Lernziel heißt „in edle und unedle Metalle ordnen“;
die Übungen prüfen nur links und rechts. Warum die Grenze zwischen Eisen und Kupfer liegt, sagt die Seite nicht. Der
Kasten zur Alufolie hat keine Übung. Vorschlag: eine Aufgabe „Zink liegt an der Luft und wird matt, Gold bleibt
blank: ordne zu und begründe“ oder ein Ablenker „Aluminium ist edel, weil Alufolie nicht rostet“ in `welche-paare`
oder `oxide-zaehlen`.

**7. `oxide-zaehlen` ist leichter als die Übung davor und gibt als Rückmeldung oft nur den Verweis auf die Seite.**
Dieselbe Seite. Die Aufgabe wiederholt `welche-paare`; bei Silber ist die Antwort immer 0, bei Magnesium immer 3. Wer
um eins danebenliegt, liest „Lies dazu noch einmal auf dieser Seite nach.“ Vorschlag: vor `hochofen-aufgaben` stellen;
einen zweiten Fehler mit Meldung („Ein Metall nimmt seinem eigenen Nachbarn links nichts weg, prüfe jedes Oxid
einzeln“); `steps` mit den drei Vergleichen.

**8. Zwei Themen auf einer Seite.** „Edle und unedle Metalle“ führt nach der Reihe noch Hochofen, Erz, Koks, Roheisen,
Kohlenstoffmonoxid und drei Gleichungen ein, mitten im Abschnitt „So erklärst du es“. Für ein Kind sind das zwei
Seiten. Vorschlag: den Hochofen in einen eigenen Abschnitt mit eigener Überschrift („So gewinnt man Eisen“) setzen,
oder eine eigene Seite daraus machen, wenn die Wortgrenze es verlangt.

**9. Die Wiederholungen wiederholen nichts.** `src/*/das-brauchst-du.yaml`. Beide Seiten nennen nur die „Ich
kann“-Sätze; die Links führen auf die Lernlandkarte, nicht auf eine Erklärung. Das entspricht dem Muster der
Plattform, die Regeln (§1) wollen aber „kompakt wiederholen“. Kapitel 2 braucht sofort: Ion, Ladungszahl, „Na gibt ein
Elektron ab, Cl nimmt eines auf“. Vorschlag: je Voraussetzung ein Satz mit einem Beispiel (Na → Na⁺ + e⁻), sonst
bleibt `redox-ohne-sauerstoff` ein Ratespiel.

**10. Sprache, einzelne Stellen.**
- `edle-und-unedle-metalle.yaml`, Definition „Edles Metall“: „Edel und unedel vergleichen: Kupfer steht links vom noch
  edleren Silber.“ / „Noble and base compare: copper is left of silver, which is nobler still.“ Beides kein Satz, im
  Englischen falsch. Vorschlag: „Edel ist ein Vergleich: Kupfer ist edler als Eisen, Silber noch edler als Kupfer.“
- `oxidation-und-reduktion.yaml`, `magnesium-wasserdampf`, Erklärung: „Auch Stoffe ohne „Oxid“ im Namen.“ Kein Satz.
  Vorschlag: „Auch ein Stoff ohne „Oxid“ im Namen kann Sauerstoff abgeben.“
- `elektronenuebergang.yaml`, Definition „Donator und Akzeptor“: vier neue Wörter in zwei Sätzen, und
  „Reduktionsmittel“ für den, der selbst oxidiert wird, bleibt ohne Begründung. Vorschlag: „Er heißt
  Reduktionsmittel, weil er den anderen reduziert.“ Die beiden Wörter als eigene Glossarbegriffe.
- `galvanisches-element.yaml`: „Pol“, „Minuspol“, „Pluspol“ und „porös“ werden benutzt, aber nicht erklärt; im Bild
  steht „Anode (−)“ vor der Definition darunter. `elektrolyse.yaml`: „Spannungsquelle“ steht zuerst in einer
  Antwortoption. Je ein Halbsatz genügt.
- Gefahrentexte: „Wasserlebewesen“ (Seite 1) und „Wassertiere“ (Kapitel 2); ein Wort wählen.
- `schmelzen.yaml`: „Natriumchlorid“ ohne „Kochsalz“ (Regeln §2, Schreibweisen).
- Englisch sonst vollständig und richtig; `elektrolyse.yaml`: „Why is aluminium not got from its ore …“ besser „Why is
  aluminium not obtained from its ore …“. Im Daniell-Bild heißt es englisch „zinc sulfate“, deutsch
  „Zinksulfat-Lösung“.

**11. Bild der Redoxreihe: Marke und Richtung.** `edle-und-unedle-metalle.yaml`, `images/redoxreihe.svg`. Das Bild
trägt die Marke „Formel“, zeigt aber eine Ordnung von Stoffen. Es ordnet von links nach rechts, `chrom-einordnen` von
oben nach unten, das Issue spricht von „edel oben“. Nur Symbole in den Kästchen; die Namen stehen in der Bildzeile.
Vorschlag: Marke „Stoff“, Namen unter die Symbole, in der Aufgabe „von unedel (oben, im Bild links)“.

**12. Selbsteinschätzung zu „Edle und unedle Metalle“ braucht das Bild der Reihe.** `src/sauerstoff/chapter.yaml`.
Alle drei Aufgaben (`chrom-einordnen`, zweimal `oxide-zaehlen`) setzen die Reihe voraus, die dort nicht zu sehen
ist; der Tipp von `chrom-einordnen` verweist auf „die Tabelle“ und „das Bild der Reihe“. Wer die Reihe nicht auswendig
weiß, bekommt „Lies sie genau“, auch wenn er das Prinzip kann. Vorschlag: `hochofen-aufgaben` oder `welche-paare` mit
der Reihe als `material` aufnehmen. Kapitel 2 fragt `zelle-beschriften` vor `weg-elektron` (nicht in der Folge der
Seite).

**13. C-06 zeigt die Richtung vor der Frage** (bekannt aus dem Plan, unverändert). Auf beiden Seiten heißt es
„Entscheide dich zuerst“ bzw. „Überlege zuerst“, der Pfeil zeigt aber schon bei „vorher“ vom Geber zum Nehmer.

**14. Plattform, für den PR:** Nach einer richtigen Antwort bleibt bei `ordering` die Marke „(am falschen Platz)“ an
einem Eintrag stehen (`chrom-einordnen`, `weg-elektron`). Bei `multiple-choice` nennt die Rückmeldung nur eine der
falsch gewählten Optionen.

## Nicht geprüft

- `lernapps check`, Build und Screenshots des Werkzeugs (nicht gestartet, um den Plan nicht zu verändern); die Tests
  (`npx vp test run`: 54 bestanden) liefen.
- Fachliche Richtigkeit, Sicherheit, Bildrechte, Quellen: Sache der Fachprüfung. Aufgefallen ist nur der Widerspruch
  bei Aluminiumoxid (Fund 1).
- Englisch: alle Seiten gelesen, Übungstexte und Rückmeldungen in der Quelle neben dem Deutschen gelesen; die Übungen
  im Browser nur auf Deutsch gelöst.
- Selbsteinschätzung Kapitel 2 und die der ganzen App, Tutor-Seiten, Vorlesen, Feedback-Modus, Glossar-Links.
- Fassung ohne JavaScript, Dunkelmodus, Tastatur und Screenreader. Breite 1280 px nur an einer Seite angesehen
  (Abschnitte als Reiter).
- `oxide-zaehlen`, `atome-fuer-ionen`, `schmelze-produkte`: je 5 bis 8 gezogene Aufgaben, nicht alle Seeds.
- Wortzahlen je Seite (350/350) nicht nachgezählt.
