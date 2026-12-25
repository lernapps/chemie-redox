# Schlussprüfung als Kind (ganze App, de und en)

Stand 892d97d (Branch `work`), `vp dev`, Playwright 360 und 1280 px, hell und dunkel stichprobenweise. Alle Übungen der
5 Lernseiten einmal falsch und einmal richtig (de und en), Selbsteinschätzung gesamt und je Kapitel (richtig, falsch,
leer), Start, Glossar, Medien. Quelltext zum Nachschlagen gelesen, nicht geändert, nichts committet.
Bildschirmfotos habe ich angesehen; vorlesen und KI-Tutor nicht geprüft.

**Urteil: Nutzbar und im Aufbau schlüssig, vor dem PR noch nacharbeiten.** Alle Aufgaben werten richtig aus, die
Selbsteinschätzung zählt richtig (14/14 und 0/14), Kein Querscrollen der Seite; die Seiten greifen ineinander.

## Hoch

1. **Elektronen gehen über, `atome-fuer-ionen`.** Bei 3 von 5 möglichen Paaren (Mg, Zn, Fe mit Ag⁺) ist die Lösung
   „Hälfte“. Ein Kind, das immer halbiert, liegt zu etwa 60 % richtig (Regeln §4: höchstens 30 %). Auch in der
   Selbsteinschätzung (2 von 3 Aufgaben der Seite). *Vorschlag:* Paare gewichten oder ergänzen (z. B. ein Ion mit 3+
   als Lösung), bis keine Rechenart über 30 % trifft; `naiv(task)`-Test dazu.
2. **Alle Ankreuzaufgaben, Reihenfolge der Optionen.** Die richtigen stehen im Wechsel: `kohle-kupferoxid-saetze`
   2-4-6, `welche-paare` 1-3-5, `batterie-saetze` 1-3. Bei den Einfachwahlen ist 6 von 10 Mal die zweite richtig.
   Nach der ersten Aufgabe errät man das Muster. *Vorschlag:* Reihenfolge in den YAML mischen.
3. **Elektrolyse, `schmelze-produkte`, Rückmeldung bei „2·m“.** „Ein Molekül hat zwei Atome, aber es entstehen nicht
   mehr Moleküle als Ionen abgeben.“ / „but the particles do not double“ versteht niemand. *Vorschlag:* „Gefragt sind
   Moleküle am Pluspol. Zähle erst die Elektronen, die am Minuspol gebraucht werden, dann wie viele je Molekül
   abgegeben werden.“
4. **Englisch, `atome-fuer-ionen`.** Sätze beginnen klein: „iron stands in a solution with Ag⁺.“, „(iron turns into
   Fe²⁺.)“, „aluminium stands …“. Auch in der Selbsteinschätzung. *Vorschlag:* Satz umstellen („A piece of {{g.name}}
   stands …“) oder großgeschriebene Namen in `ionen.yaml`.
5. **Beide Wiederholungsseiten (de, en).** Als Linktext stehen IDs: „chemie/reaktionsgleichung-aufstellen (externe
   Seite, …)“, „chemie/ionen-bilden“ usw., auch im Produktions-Build. Darunter kommt dieselbe Liste noch einmal mit
   Namen. *Vorschlag:* klären, woher die Plattform die Namen nimmt; ist es ein Werkzeugfehler, in den PR.

## Mittel

6. **Edle und unedle Metalle, Tabelle „Metall + Oxid erhitzt“, 360 px.** Die entscheidende Spalte „Reaktion?“ liegt
   außerhalb, man muss wischen. *Vorschlag:* kürzere Köpfe oder Zeilen wie „Magnesium + Aluminiumoxid | ja“.
7. **Edle und unedle Metalle, Definitionen.** „Unedles Metall: … kann anderen Oxiden den Sauerstoff wegnehmen.“ Die
   Tabelle zeigt, dass auch Kupfer (edel) das bei Silberoxid tut. Wieso ist Kupfer dann edel? *Vorschlag:* „… den
   Oxiden vieler Metalle“ und sagen, dass „wegnehmen“ immer ein Vergleich zweier Metalle ist, edel/unedel die Lage in
   der Reihe.
8. **Edle und unedle Metalle, Hochofen.** Drei Formeln stehen ohne Satz da; die ersten beiden (C → CO₂ → CO) erwähnt
   der Text nicht, er sagt nur „Aus dem Koks entsteht CO“. Die Schnittzeichnung trägt die Marke „Formel“, der Text
   darunter spricht über Farben („Braun ist Erz“). *Vorschlag:* je Formel ein halber Satz; Marke prüfen.
9. **Elektronen gehen über, Erklärung zu `kupfer-in-silberloesung`.** „Dasselbe Kupfer, das bei Eisen nimmt, gibt
   hier“: bei Eisen nimmt das Kupfer-**Ion**, hier gibt das Kupfer-**Atom**. *Vorschlag:* „Beim Eisennagel nahm das
   Kupfer-Ion Elektronen auf, hier gibt das Kupfer-Atom welche ab: Silber ist edler.“
10. **Das galvanische Element, Zitrone.** „An ihm nimmt etwas aus dem Saft die Elektronen auf.“ Was ist „etwas“?
    *Vorschlag:* offen sagen: „Welches Teilchen das ist, klären wir hier nicht.“
11. **Das galvanische Element / Glossar.** „Halbzellen“ (Definition), „Spannung“ und auf der Elektrolyse-Seite
    „Graphit“ werden nie erklärt. „Trennwand“ im Text heißt im Bild und Glossar „Diaphragma“, ohne dass der Text beide
    verbindet. In „Zwei Richtungen“ heißt die Spalte nur „Zelle“. *Vorschlag:* je ein Halbsatz; „Trennwand
    (Diaphragma)“; „Galvanisches Element“ als Spaltenkopf.
12. **Ordnungsaufgabe `weg-elektron`, 360 px.** Die Wörter brechen mitten durch („Kupferblec/h“), die Zeilen sind sehr
    schmal. *Vorschlag:* kürzere Einträge („Kupfer-Ion nimmt es auf“, „Im Kupferblech“); Layout als Werkzeugfund.
13. **`chrom-einordnen`.** Die Startreihenfolge ist fast die Lösung (nur die letzten zwei tauschen).
    *Vorschlag:* andere Startfolge, falls die Plattform das erlaubt, sonst ein fünftes Metall (Magnesium oder Silber).

## Niedrig

14. **Elektronen gehen über, Versuch.** Text: „achte auf den Nagel“, das Bild zeigt einen flachen Haufen („Unten liegt
    graues Eisen“). Der Nagel kommt erst darunter. *Vorschlag:* „achte auf das Eisen; als Nagel unten gezeichnet“.
15. **Oxidation und Reduktion, Versuch Schritt 2.** Im Bild glüht nichts (Verweis auf Bild 1 hilft). Komponentenfund.
16. **Oxidation und Reduktion, Übergabe.** Marke „Teilchen“, darunter Stoffnamen („Kupferoxid“, „Eisen“, „Kupfer ist
    übrig“). *Vorschlag:* „Kupfer-Atom“, „Eisen-Atom“ oder den Modellsatz direkt ans Bild.
17. **Aufgaben, die ohne die Seite gehen:** `redox-ohne-sauerstoff` (steht wörtlich im Kasten darüber),
    `elektrolyse-von-selbst` (folgt aus „erzwungen“), `zelle-beschriften` Nummern 3 bis 5. Am Ende der Elektrolyse
    wird es leichter statt schwerer. *Vorschlag:* eine davon durch eine Vorhersage ersetzen.
18. **`schmelze-produkte`.** Der Tipp nennt die Ladung von Cl⁻ und O²⁻, nicht die der Metall-Ionen (Li, K, Ca, Al);
    die braucht man aber. *Vorschlag:* Ion in der Aufgabe nennen („Lithiumoxid (Li⁺, O²⁻)“).
19. **Dunkel, `zelle-beschriften`.** Die weißen Nummernkreise 4 und 5 verschwinden auf dem weißen Bildgrund.
    Werkzeugfund (Kreise mit Rand).

## Was gut trägt

Jede Seite greift die offene Frage der vorigen auf und benennt die nächste; der Rollenwechsel Geber/Nehmer wird
ausdrücklich gesagt; Rückmeldungen nennen Weg statt Ergebnis; Daniell- und Elektrolysebild sind bei 360 px und dunkel
gut lesbar.
