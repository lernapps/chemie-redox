---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 4
failedChecks: { accessible: 2, checks-pass: 29, explainer-readable-without-js: 1, links-resolve: 2, pages-reachable: 1 }
---

# Plan: chemie-redox, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende beschreiben Oxidation und Reduktion als Übergabe, erst von Sauerstoff, dann von Elektronen, und erklären damit
Metallgewinnung, Elektrolyse und Batterie. Auftrag: lernapps/apps#425.

## Key decisions

- Archetyp `explainer`, Format 2, `strand: chemie/chemische-reaktion`: so verlangt es das Issue.
- Sprachen `[de, en]`, Deutsch ist Ausgang. Anrede „du“ / „you“.
- Keine Klassenstufe in Titel, Beschreibung, Texten, README oder diesem Plan.
- Zwei Kapitel: `sauerstoff`, `elektronen`. Je ein `recap` am Kapitelanfang.
- Kein `scope`: keine `open-task` geplant (guess).
- Musterseite: `sauerstoff/oxidation-und-reduktion`.
- Haltepunkte Recherche und Plan samt Inhaltsmethode genehmigt der Orchestrator (Regeln, Nachtrag 1). **Genehmigt**
  (Stand `eab8fdd`): „genehmigt vom Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen (Nachtrag 1
  der Regeln), mit Auflagen“. Die Kästchen bleiben leer: `lernapps plan done` hakt nur Aufgaben der Phase im Kopf
  (`code`) ab, die Haltepunkte liegen in früheren Phasen, und von Hand wird nichts abgehakt.
- Auflagen (gelten vor den Aufgabentexten dieses Plans):
  1. Abschnitt „Commit“: kein Veröffentlichen, kein Push auf `main`, kein Listing, kein Katalog-PR. Ende ist der PR
     `work` → `main` (Regeln §6). Gestrichen sind damit: „Checkpoint: publish“, „Load skill `lernapps-commit`“, „Load
     skill `lernapps-listing`“, „Commit this plan on `main`“, „Checkpoint: list“, „If the plan changed“ und „Entry
     draft“. Der Aufgabentext bleibt (das Werkzeug erlaubt kein Ändern); beim Erreichen `plan skip` mit Verweis hierher.
  2. Musterseite prüft ein frischer Agent als Lernender, ohne Halt beim Menschen. Zwei Schlussprüfungen als eigene
     Aufgaben in „Code“, je ein neuer Agent.
  3. Zitronenbatterie: Zink gibt Elektronen ab. Kupfer wird nicht verbraucht; an ihm nimmt etwas aus dem Saft
     Elektronen auf. Was genau, vor dem Schreiben belegen, sonst ungeprüft.
  4. Eine einzelne Zitrone bringt keine gewöhnliche Lampe oder LED zum Leuchten: Spannung mit dem Voltmeter messen.
  5. Daniell: Sulfat-Ionen wandern durch die Trennwand zum Zink; kein Pfeil zeigt Kupfer-Ionen auf dem Weg zum Zink.
  6. Elektrolyse von Zinkiodid und Versuche mit Kupfersulfat nur zeigen, ohne Mengen. C-03 nutzen oder den Verzicht im
     PR begründen. Was unbelegt bleibt, steht im PR.
- C-03 wird nicht eingesetzt (in den PR): Keine Seite braucht das Periodensystem. Die Redoxreihe folgt aus
  Versuchsergebnissen, nicht aus der Stellung im System; Ionenbildung ist vorausgesetzt (Recap).
- `phase: code` im Kopf stammt aus dem Gerüst und wird nur über `lernapps plan` geändert. Vor der Genehmigung entsteht
  außer C-06 (Regeln §1: Komponente vor den Seiten) kein Inhalt.
- Die Musterseite prüft statt eines Menschen ein frischer Agent als Lernender (Regeln §6).
- Branch `work`; kein Push auf `main`. Zum Ende ein PR `work` → `main`; den Katalogeintrag macht diese Session nicht.

## Notes

### Vorgaben, die jeder bauende Agent liest (Branch `origin/vorgaben`, mit `git show origin/vorgaben:<Pfad>`)

- `konzepte/epic/regeln.md` (gilt vor dem Issue), `konzepte/epic/issues/425.md`
- `konzepte/README.md` (Konventionen: Ebenen-Marke, Vorher-Nachher-Tafel, Sicherheit, Daten)
- `konzepte/C-06-uebergabe.md`, `konzepte/mockups/C-06-uebergabe.html`, `konzepte/mockups/mockup.css`,
  `konzepte/mockups/mockup.js`
- `konzepte/C-02-versuch.md`, `konzepte/C-04-atom-bilanz.md` (nur um zu wissen, welche Stelle offen bleibt)
- `konzepte/daten/elemente.yaml`, `elementfarben.yaml`, `stoffe.yaml`, `piktogramme/`: nur Gezeigtes nach `src/data/`
  bzw. `src/images/`; Stoffwerte vorher an der Quelle prüfen, Gefahren aus GESTIS.

### Skill-Referenzen (unter `/home/user/chemie-redox/`)

- `.agents/skills/app-content/SKILL.md` (Inhaltsleitfaden der App)
- `.agents/skills/lernapps-explainer/SKILL.md`
- `.agents/skills/lernapps-explainer/references/blocks.md`
- `.agents/skills/lernapps-explainer/references/exercises.md`
- `.agents/skills/lernapps-explainer/references/structure.md`
- `.agents/skills/lernapps-explainer/references/rules.md`
- `.agents/skills/lernapps-explainer/references/components.md` (C-06)
- `.agents/skills/lernapps-explainer/references/runtime.md` (nur bei Laufzeitfehlern)
- `.agents/skills/lernapps-explainer-design/SKILL.md`, dazu `references/rules.md`, `references/map-rules.md`
- `.agents/skills/lernapps-exercise-patterns/references/chemistry.md`, `page-structures.md`, `figures.md`, `success.md`
- `.agents/skills/lernapps-content-questions/SKILL.md`, dazu `references/question-types.md`
- `.agents/skills/lernapps-cli/SKILL.md`, dazu `references/code-rules.md`
- `.agents/skills/lernapps-learner-check/SKILL.md`, dazu `references/page.md`, `subject.md`, `whole-app.md`

### Recherche (Stand 2026-12-23)

**Strang** `chemie/chemische-reaktion`, `explainerFocus: strand`. Karte: https://lernapps.net/apps/map/chemie.json (gelesen;
Status der Karte: `draft`, ohne Review). Keiner der 5 Bausteine wird bisher von einer App geübt.

| Kapitel | Baustein (id) | „Ich kann …“ (Karte) | `requires` |
|---|---|---|---|
| sauerstoff | `oxidation-und-reduktion` | Oxidation und Reduktion als Aufnahme und Abgabe von Sauerstoff beschreiben | reaktionsgleichung-aufstellen, verbrennung |
| sauerstoff | `edle-und-unedle-metalle` | Metalle nach ihrer Reaktionsfähigkeit mit Sauerstoff in edle und unedle Metalle ordnen | oxidation-und-reduktion, metalle-und-nichtmetalle |
| elektronen | `redoxreaktion-als-elektronenuebergang` | eine Redoxreaktion als Übertragung von Elektronen zwischen Teilchen beschreiben | oxidation-und-reduktion, ionen-bilden |
| elektronen | `galvanisches-element` | erklären, wie in einer Batterie oder einem galvanischen Element chemische Energie in elektrische umgewandelt wird | redoxreaktion-…, energieumwandlung-bei-reaktionen |
| elektronen | `elektrolyse` | die Elektrolyse einer Salzlösung oder Salzschmelze als erzwungene Redoxreaktion beschreiben | redoxreaktion-…, elektrische-leitfaehigkeit |

**Lehrpläne** (nur Einordnung; die Reihenfolge gibt die Karte vor):

- KMK, Bildungsstandards Chemie MSA (i. d. F. vom 13.06.2024), S. 15: „Säure-Base-Reaktionen und Redoxreaktionen als
  Donator-Akzeptor-Vorgänge“. PDF geöffnet.
  https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2024/2024_06_13-WeBiS_Chemie_MSA.pdf
- Bayern, LehrplanPLUS Gymnasium Chemie 9 (NTG), Lernbereich 3: Metalle in Metallsalzlösungen, Teilgleichungen,
  Elektrolyse (z. B. Zinkiodid-Lösung), Daniell-Element, Redoxreihe, „leere Batterie“. Seite geöffnet.
  https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch-ntg
- Hessen, Kerncurriculum Gymnasium Sek. I Chemie, S. 32–33: Oxidationsversuche, elektrochemische Vorgänge; nur die
  Fundstellen per Suche geprüft, Seiten nicht ganz gelesen.
  https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-06/kerncurriculum_chemie_gymnasium-1.pdf
- NRW, Kernlehrplan 2019: **nicht geprüft** („Recv failure: Connection reset by peer“, WebFetch „HTTP 503“).

**Zweitquellen** (geöffnet; Fakten übernommen, keine Sätze):

| Baustein | Adresse, Titel | belegt |
|---|---|---|
| oxidation-und-reduktion | https://de.wikibooks.org/wiki/Anorganische_Chemie_f%C3%BCr_Sch%C3%BCler/_Metalle_und_Redoxreaktionen_%26_Energiediagramm (CC BY-SA) | Sauerstoffübertragung; CuO mit Fe, schwarz → rot, FeO als Schulgleichung; Cu nimmt FeO den Sauerstoff nicht ab |
| oxidation-und-reduktion | https://seilnacht.com/Download/kupfero2.pdf „Die Reduktion von Kupfer(II)-oxid“ (Seilnacht) | Versuch CuO mit Eisen; nicht als Schülerversuch |
| beide Kapitel 1 | https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/redoxreaktionen | gekoppelte Oxidation und Reduktion; Thermit mit Fe₂O₃ und Al, Schienenschweißen |
| edle-und-unedle-metalle | https://www.chemie.de/lexikon/Unedle_Metalle.html „Unedle Metalle“ | unedel reagiert mit Luftsauerstoff; Passivierung (Al wirkt edel) |
| edle-und-unedle-metalle | https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/eisen-stahlherstellung | Hochofen: Koks, heiße Luft, CO reduziert die Eisenoxide, Roheisen |
| elektronenuebergang | https://de.serlo.org/chemie/157600/redox-reaktion, …/154812/oxidation, …/154665/reduktion (CC BY-SA 4.0 auf der Oxidations-Seite) | Oxidation = e⁻-Abgabe, Reduktion = e⁻-Aufnahme, Reduktions-/Oxidationsmittel |
| elektronenuebergang, Reihe | https://www.chemie.de/lexikon/Elektrochemische_Spannungsreihe.html | Standardpotentiale: Mg, Al, Zn, Fe, Cu, Ag, Au in dieser Folge |
| galvanisches-element | https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/galvanische-elemente | Daniell-Element, Teilgleichungen, 1,11 V bei 1 mol/L |
| galvanisches-element | https://daten.didaktikchemie.uni-bayreuth.de/experimente/Kinder/PDF/Zitronenbatterie.pdf | zwei verschiedene Metalle; Zitrone ist nur Elektrolyt |
| elektrolyse | https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/elektrolyse | Kathode gibt, Anode nimmt e⁻; Schmelze NaCl; Aluminium-Gewinnung |
| elektrolyse | https://de.wikibooks.org/wiki/Anorganische_Chemie_f%C3%BCr_Sch%C3%BCler/_Redoxreaktionen_als_Elektronen%C3%BCberg%C3%A4nge | Elektrolyse als erzwungene Redoxreaktion, ZnI₂-Lösung |

**Ungeprüft** (nicht als Tatsache auf eine Seite, bevor belegt):

- Gefahren und Piktogramme aller Stoffe: GESTIS-Artikel „HTTP Error 401: Unauthorized“ (nur die Suche antwortet).
  Kein Piktogramm aus `stoffe.yaml` gilt als bestätigt. Bedingung für jede Versuchsseite.
- `daten/stoffe.yaml`: de.wikipedia.org „HTTP Error 429: Too Many Requests“ (zweimal); auch keine Wikipedia-Artikel
  gelesen.
- Was an der Kupferelektrode der Zitronenbatterie Elektronen aufnimmt, ist **ungeprüft** und in den Quellen
  uneinheitlich. Die Seite nennt es nicht und stellt dafür keine Teilgleichung auf.
  - Geöffnet: Siemens Stiftung, https://medienportal.siemens-stiftung.org/view/104981 (CC BY-SA 4.0): nach kurzer
    Belastung Wasserstoff aus H⁺; die LED leuchtet nicht in jedem Aufbau. https://en.wikipedia.org/wiki/Lemon_battery
    und https://chem.libretexts.org/Courses/University_of_California_Davis/UCDemos/Orange_Lemon_Battery: ebenfalls
    Wasserstoff.
  - Nicht geöffnet, nur Suchtreffer: Peper-Bienzeisler u. a., CHEMKON 2013 (doi 10.1002/ckon.201310199), und Rosenberg
    u. a. 2018 (pedocs, „Connection reset by peer“, „HTTP 503“): vor allem Sauerstoff aus der Luft.
  - Das Blatt der Uni Bayreuth (geöffnet) lässt mit einer Zitrone eine Lampe leuchten; wird nicht übernommen (Auflage 4).
- Nachtrag: Die Seite benennt jetzt Oxonium-Ionen (Vorgabe des Auftraggebers). Quellenlage mit Widerspruch zum
  Luftsauerstoff: `.vibe/reviews/einstiege.md`, „Zweite Runde“.
- Spektrum-Lexikon „Daniell-Element“: „HTTP Error 403: Forbidden“; nicht genutzt.
- Ob bei CuO + Fe reines FeO entsteht (vermutlich Gemisch von Eisenoxiden): nicht belegt; Text sagt „Eisenoxid“.
- Ausgeglichene Gleichungen für Hochofen und ZnI₂ sind selbst aufgestellt; der Fachprüfer prüft sie.
- Blau wird blasser beim Eisennagel, braune Schlieren bei ZnI₂: Beobachtungen aus Fachwissen, noch ohne Quelle.
- Fachdidaktische Literatur zu den Fehlvorstellungen: nicht geöffnet; die Liste stammt aus Regeln §3 und Annahmen.
- `.vibe/research-chemie.md` in lernapps/apps: gelesen; es begründet nur `requires`-Kanten, nichts zu Redox außer
  offenem Punkt 2 (`oxidation-und-reduktion` braucht vielleicht nur die Wortgleichung).

### Seitenschnitt (alle 5 Bausteine geübt)

| Seite | Baustein(e) | Komponenten und Bilder | ohne eigene Übung vorausgesetzt |
|---|---|---|---|
| `sauerstoff/das-brauchst-du` | recap: reaktionsgleichung-aufstellen, verbrennung, metalle-und-nichtmetalle | keine | diese drei |
| `sauerstoff/oxidation-und-reduktion` (Musterseite) | oxidation-und-reduktion | C-06 mit „O“; Tafel; C-02, C-04 | Recap |
| `sauerstoff/edle-und-unedle-metalle` | edle-und-unedle-metalle | Redoxreihe, Hochofenbild; Thermit nur zeigen, C-02 | Recap |
| `elektronen/das-brauchst-du` | recap: ionen-bilden, elektrische-leitfaehigkeit, energieumwandlung-bei-reaktionen | keine | diese drei |
| `elektronen/elektronenuebergang` | redoxreaktion-als-elektronenuebergang | C-06 mit „2 e⁻“; Teilgleichungen; Metalle in Salzlösungen (nur zeigen); C-02 | Recap |
| `elektronen/galvanisches-element` | galvanisches-element | eigenes Bild Daniell-Element; Zitronenbatterie mit Voltmeter | Recap |
| `elektronen/elektrolyse` | elektrolyse | eigenes Bild Elektrolyse (nur zeigen) | Recap |

- Skizzen: `.vibe/sketches/seiten.md`.
- Recap-Seiten nennen je Baustein den „Ich kann …“-Satz aus der Karte (vorhanden).
- Roter Faden (guess): Kapitel 1 „Wie kommt man an Metall?“, Kapitel 2 „Wie kommt Strom aus Metall?“. Erfundene Szene,
  keine realen Lernenden.
- C-06 dreht die Rollen um und die Seite sagt das: Bei Sauerstoff wird der Nehmer oxidiert, bei Elektronen der Geber.
- Fehlvorstellungen als Ablenker: Oxidation läuft allein; Elektronen wandern durch die Lösung; die Batterie speichert
  Strom; Elektrolyse läuft von selbst; beim Verbrennen verschwindet Stoff.

### Je Baustein: Weg und abgefangene Fehlvorstellung

- oxidation-und-reduktion: aus dem Versuch ableiten, wer O abgibt und wer aufnimmt. Fängt: Oxidation läuft allein.
- edle-und-unedle-metalle: aus Versuchsergebnissen die Reihe bauen. Fängt: jedes Metall nimmt jedem den Sauerstoff weg.
- redoxreaktion-als-elektronenuebergang: Ionen vorher/nachher vergleichen, e⁻ zählen. Fängt: Redox braucht Sauerstoff.
- galvanisches-element: Geber und Nehmer trennen, Weg der e⁻ verfolgen. Fängt: e⁻ wandern durch die Lösung; die
  Batterie speichert Strom.
- elektrolyse: gegen die Reihe vorhersagen. Fängt: Elektrolyse läuft von selbst.

### Umfang und Quellen

- Drin: die 5 Bausteine, Deutsch und Englisch. Nicht drin: Verbrennung als Kennzeichen (#419), Energieformen allgemein
  (#427), Protonenübergabe (#426), Oxidationszahlen, Berechnen von Zellspannungen, Faraday-Gesetze (keiner der
  Bausteine verlangt sie).
- Datenbereich: Metalle Mg, Al, Zn, Fe, Cu, Ag, Au; keine Stoffmengenrechnung.
- Was die App nicht kann: keine echten Versuche; C-02 zeigt weder Voltmeter noch Elektroden mit Belag (siehe Funde).

### Komponenten

- C-06 `UebergabeAnzeige`: fertig (Commit `e985f72`, `src/components/`, Nutzung `docs/UebergabeAnzeige.md`), gemeldet.
- C-02 `VersuchAnzeige` (#418, Herkunft lernapps/chemie-stoffe `c1cda9f`) und C-04 `AtomBilanzAnzeige` (#421, Herkunft
  lernapps/chemie-gleichungen `399dcd6`, neu kopiert): aus `origin/vorgaben:konzepte/komponenten/` (`be78fe2`) nach `src/components/`
  übernommen, nur mit `vp check --fix` formatiert. Nutzung: README je Ordner dort (C-04 auch `atom-bilanz.yaml`).
  Noch auf keiner Seite eingesetzt (AP6). C-06 ist vorhanden; die Stellen für C-02 und C-04 sind nicht mehr blockiert.
- Funde an den Komponenten (nicht selbst beheben, in den PR):
  - C-02: `feststoff` kennt nur weiß, grau, schwarz, braun; rotes Kupfer ist nicht darstellbar.
  - C-02: keine Spannungsquelle, keine Elektroden mit Belag, kein Voltmeter (Elektrolyse, Zitronenbatterie, Daniell).
  - C-02: GESTIS-Abgleich offen; `stand.gas` liest der Screenreader nicht als Gerätestand.
  - C-04: `formel` und `symbol` brauchen Sprachkarten, sonst Buildfehler; Tests prüfen nicht die Bedienung.
- Musterseite, in den PR: Gefahren für CuO und Eisen nicht an Sicherheitsdatenblatt, ECHA oder RiSU geprüft, deshalb
  nur „Schutzbrille“ ohne Piktogramm (GESTIS-API tabu, Regeln Nachtrag 2; der Vermerk „GESTIS … 401“ unter
  „Ungeprüft“ stammt von davor). Das Aufglühen von CuO mit Eisenpulver belegt das Seilnacht-Blatt (geöffnet); es nennt
  das Rohprodukt unrein, „rötliches Metall zwischen dunklen Körnern“ ohne Reinigung bleibt ungeprüft.
- Funde aus der Lernenden-Prüfung, die nur außerhalb dieser Seite lösbar sind (in den PR):
  - C-02: kein Glühen, nur ein einfarbiger Feststoff (kein Gemisch, kein Kupferrot). Auf der Musterseite ersetzt das
    eigene Bild `glimmen-und-produkt.svg` die Beobachtung.
  - C-06 (eigene, verteilt, nicht geändert): Der Pfeil zeigt die Richtung schon bei „vorher“; die Marke heißt immer
    „Teilchen“, auch wenn die Kreise Formeln tragen (Seite erklärt es).
  - Plattform: Das Zahlenfeld liest hinter der Zahl nur das eine Wort aus `unit` („6 Atome“ ja, „6 O“ nein).
  - Plattform: Recap-Seiten zeigen die Voraussetzungen als Kennungen („chemie/reaktionsgleichung-aufstellen“).
  - Plattform: Der Lizenzhinweis liegt auf der rechten unteren Ecke eines Bildes.
- Daniell-Element, Elektrolyse, Hochofen, Redoxreihe: eigene Bilder dieser App (selbst gezeichnetes SVG; Komponente nur,
  wenn kein Block reicht).

### Arbeitspakete

| Paket | Status |
|---|---|
| AP0 Gerüst (`init`, Plan, `create`, `update`, zwei Kapitel, LICENSE) | fertig |
| AP1 C-06 `UebergabeAnzeige` mit Logikmodul und Test (Ladung und Atomzahl) | fertig (`e985f72`) |
| AP2 Inhaltsleitfaden `.agents/skills/app-content/SKILL.md` füllen | fertig |
| AP3 Musterseite `sauerstoff/oxidation-und-reduktion`, Lerner- und Fachprüfung | Seite gebaut (de, en), Funde der Lerner-Prüfung eingearbeitet; Fachprüfung offen |
| AP4 Kapitel 1 übrige Seiten (recap, edle-und-unedle-metalle) | gebaut (de, en), Selbsteinschätzung Kapitel 1; Prüfungen offen. Einzelne Paare der Ergebnistabelle sind aus der Reihe abgeleitet, nicht je an einer Quelle belegt |
| AP5 Kapitel 2 (recap, elektronenuebergang, galvanisches-element, elektrolyse) | offen |
| AP6 C-02 und C-04 einsetzen | auf der Musterseite eingesetzt; übrige Seiten offen |
| AP7 Selbsteinschätzung | offen |
| AP8 Zwei Prüfungen (Lernende, beide Sprachen; Fach, Sicherheit, Bildrechte) | offen |
| AP9 PR `work` → `main` | offen |

### Prüfen

`npx vp build` nach jeder Seite, `npx vp check --fix` vor jedem Commit, `npx --no -- lernapps check` vor jedem Push
(Bericht: `node_modules/.cache/lernapps/validation-report.yaml`). Ansehen: `npx --no -- lernapps screenshots`.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [ ] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [ ] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [ ] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

### Answers

Kein Interview und keine Antworten eines Menschen. Die folgenden Zeilen sind Annahmen aus Issue und Regeln.

- Goal: siehe „Goal“ (Issue, Leitidee).
- Learners: Fach Chemie; Vorwissen laut `requires` der Lernlandkarte (siehe recap-Seiten).
- Model and focus: Donator-Akzeptor-Bild der Übergabe; die Redoxreihe wächst mit jedem Versuch (Issue).
- Hurdles: siehe Fehlvorstellungen unter „Notes“.
- Content: aus Lernlandkarte, Lehrplänen, Fachliteratur (Regeln §5).
- Amount: beide Kapitel, alle 5 Bausteine.
- Languages: Deutsch und Englisch (Regeln §2).
- Look and feel: fixed by the archetype.
- Terms: Schreibweisen aus Regeln §2.
- Finding the app: Redoxreaktion, Oxidation, Reduktion, galvanisches Element, Elektrolyse (guess).

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

Je Seite: Einstiegsaufgabe → Beobachtung → Deutung → Übungen (erkennen, anwenden, neue Lage); mindestens vier Übungen,
höchstens drei Viertel zum Raten, nie alle gleicher Art. Keine zwei Seiten mit demselben Satz an Übungsarten. Höchstens
350 Wörter Lesetext und 350 in Aufgaben je Seite. Ablenker sind die Fehlvorstellungen oben. Einzelheiten für die
Bauenden: `.agents/skills/app-content/SKILL.md`; Schritte je Seite: `.vibe/sketches/seiten.md`.

| Seite | Muster (Übungsarten) | Einstieg · Wechsel · Belohnung · Geschichte (guess) |
|---|---|---|
| oxidation-und-reduktion | Geber/Nehmer zuordnen (`single-choice`, `multiple-choice`, `matching`, `number`) | Pulver wird rot, warum? · schauen, schalten, zuordnen · Rollen selbst benennen · Metall aus Erz |
| edle-und-unedle-metalle | Reihe (`ordering`, `multiple-choice`, `generated`, `matching`) | Wer gewinnt den Sauerstoff? · vorhersagen, ordnen · eigene Reihe, Rückblick · Schienenschweißen, Hochofen |
| elektronenuebergang | Teilgleichungen (`matching`, `generated`, `single-choice`, `true-false`) | Nagel wird rot · beobachten, zählen · Teilgleichung selbst · Werkbank |
| galvanisches-element | Zelle (`labelled-figure`, `ordering`, `single-choice`, `multiple-choice`) | Was misst das Voltmeter an der Zitrone? · beschriften, Weg verfolgen · eigenes Element erklären · Batterie |
| elektrolyse | Umkehr (`matching`, `generated`, `true-false`, `single-choice`) | Geht es rückwärts? · vorhersagen, prüfen · Rückblick über beide Kapitel · Metall zurückholen |

- C-06: drei Zeitpunkte durchschalten und sehen, was wandert und wer gibt. Sie zeigt nur; geübt wird mit Blöcken.
- Redoxreihe (Tabelle/Bild): Zeile je Versuch; ablesen, welches Metall dem anderen Oxid den Sauerstoff wegnimmt.
- Hochofenbild: den Weg des Sauerstoffs vom Erz zum Kohlenstoffmonoxid verfolgen.
- Daniell-Bild: Elektronen durch den Draht, Ionen durch das Diaphragma verfolgen; danach beschriften.
- Elektrolysebild: zu jeder Elektrode den Vorgang vorhersagen; mit dem Daniell-Element vergleichen.
- Grenzen: keine echten Versuche; was C-02 nicht darstellt (siehe Funde), zeigen Bild und Text.

<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] AP1: C-06 UebergabeAnzeige mit Logikmodul und Test (Ladung und Atomzahl); zeigt die Übergabe in drei Zeitpunkten
- [x] AP3: Musterseite sauerstoff/oxidation-und-reduktion (de, en); zeigt Aufbau, Übungen und C-06
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] Funde der Fachabnahme beheben: Brücke Sauerstoff-Elektronen, Vermutungen, Gefahrzeichen, Reihe umgedreht, abgeklemmte Elektrolyse
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] AP4: Kapitel sauerstoff: recap und edle-und-unedle-metalle; zeigt Redoxreihe und Hochofen
- [ ] AP5: Kapitel elektronen: recap, elektronenuebergang, galvanisches-element, elektrolyse
- [ ] AP6: C-02 (#418) und C-04 (#421) an den offenen Stellen einsetzen
- [ ] Schlussprüfung 1: neuer Agent ohne Vorwissen nutzt die ganze App als Kind der Zielstufe, in de und en; Funde beheben, Rest in den PR
- [ ] Schlussprüfung 2: neuer Agent ohne Vorwissen prüft Chemie, Sicherheit und Bildrechte; Funde beheben, Ungeprüftes in den PR
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
