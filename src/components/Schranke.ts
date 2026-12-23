// Schranke: Was eine Vermutung auflöst, bleibt verborgen, bis die Lernenden es selbst öffnen. Ein Knopf (Vue) meldet sich
// hier an; verborgen wird alles, was im Seiteninhalt hinter dem ersten noch geschlossenen Knopf steht. Die Überschriften
// der Abschnitte bleiben (Inhaltsverzeichnis, Blättern). Wo etwas fehlt, steht derselbe Knopf noch einmal: an der Stelle
// jeder Komponente, sonst unter der Überschrift. Ohne JavaScript läuft nichts davon: dann ist alles sichtbar.
// Tabellen, die etwas auflösen, sind deshalb Komponenten (TabelleAnzeige), keine Tabellen-Blöcke.
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch, type Ref } from "vue";

const ZU = "schranke-zu";
const HINWEIS = "schranke-hinweis";
const INSEL = "schranke-insel";

type Schranke = { el: HTMLElement; knopf: string; offen: Ref<boolean> };
const schranken = new Set<Schranke>();

const imDokument = (a: Schranke, b: Schranke): number =>
  a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

const ersteGeschlossene = (): Schranke | undefined =>
  [...schranken].sort(imDokument).find((schranke) => !schranke.offen.value);

/** Nie zweimal derselbe Text untereinander: Der zweite Knopf nennt den Abschnitt, in dem er steht. */
function beschriftung(doc: Document, schranke: Schranke, ziel: HTMLElement): string {
  const titel = ziel.closest("section")?.querySelector("h2, h3")?.textContent?.trim();
  if (!titel) return schranke.knopf;
  return doc.documentElement.lang.startsWith("en") ? `Open “${titel}”` : `„${titel}“ öffnen`;
}

function hinweis(doc: Document, schranke: Schranke, ziel: HTMLElement): HTMLElement {
  const absatz = doc.createElement("p");
  absatz.className = HINWEIS;
  // Ein Knopf je Abschnitt reicht: Weitere verborgene Stellen darin zeigen nur drei Punkte.
  if (ziel.closest("section")?.querySelector(`.${HINWEIS} button`)) {
    absatz.textContent = "⋯";
    return absatz;
  }
  const knopf = doc.createElement("button");
  knopf.type = "button";
  knopf.textContent = beschriftung(doc, schranke, ziel);
  knopf.addEventListener("click", () => {
    schranke.offen.value = true;
    // Der Knopf hier verschwindet: Der Fokus geht an die Stelle, an der er stand.
    ziel.tabIndex = -1;
    ziel.focus({ preventScroll: true });
  });
  absatz.append(knopf);
  return absatz;
}

/** Verbirgt ein Element. Eine Komponente behält ihren Platz und zeigt darin den Knopf. */
function verberge(element: Element, schranke: Schranke): void {
  const doc = element.ownerDocument;
  if (element.matches(".explainer-component")) {
    element.classList.add(INSEL);
    const insel = element.querySelector<HTMLElement>(".explainer-island");
    // Erst nach der Hydrierung etwas hineinsetzen, sonst passt das Markup nicht mehr zur Komponente.
    if (element.hasAttribute("data-hydrated")) insel?.append(hinweis(doc, schranke, element as HTMLElement));
    else {
      const warten = new doc.defaultView!.MutationObserver(() => {
        warten.disconnect();
        anwenden(doc);
      });
      warten.observe(element, { attributeFilter: ["data-hydrated"] });
    }
  } else if (element.querySelector(".explainer-component")) {
    for (const kind of element.children) verberge(kind, schranke);
  } else element.classList.add(ZU);
}

function verbergeAbschnitt(abschnitt: Element, schranke: Schranke): void {
  const [titel, ...rest] = [...abschnitt.children];
  if (!titel) return;
  for (const kind of rest) verberge(kind, schranke);
  if (!abschnitt.querySelector(".explainer-component"))
    titel.after(hinweis(abschnitt.ownerDocument, schranke, titel as HTMLElement));
}

/** Alles neu: erst alles zeigen, dann hinter der ersten geschlossenen Schranke verbergen. */
function anwenden(doc: Document): void {
  for (const absatz of doc.querySelectorAll(`.${HINWEIS}`)) absatz.remove();
  for (const element of doc.querySelectorAll(`.${ZU}, .${INSEL}`)) element.classList.remove(ZU, INSEL);
  const schranke = ersteGeschlossene();
  if (!schranke) return;
  const main = schranke.el.closest("main");
  // Von der Komponente des Knopfs aus: Ihr eigener Inhalt bleibt.
  const start = schranke.el.closest(".explainer-component") ?? schranke.el;
  for (let knoten: Element = start; main && knoten !== main; knoten = knoten.parentElement!) {
    for (let nach = knoten.nextElementSibling; nach; nach = nach.nextElementSibling) {
      // Das Blättern zwischen den Abschnitten gehört nicht zum Inhalt.
      if (nach.tagName === "NAV") continue;
      if (nach.matches("section")) verbergeAbschnitt(nach, schranke);
      else verberge(nach, schranke);
    }
  }
}

/** Ein Link auf etwas Verborgenes (z. B. eine Übung) öffnet die Schranken davor. */
function oeffneFuerAnker(doc: Document): void {
  const ziel = doc.getElementById(decodeURIComponent(doc.location.hash.slice(1)));
  const verborgen = `.${ZU}, .${INSEL}`;
  if (!ziel?.closest(verborgen)) return;
  for (const schranke of [...schranken].sort(imDokument)) {
    if (!ziel.closest(verborgen)) break;
    schranke.offen.value = true;
    anwenden(doc);
  }
  ziel.scrollIntoView();
}

/** Die Komponente markiert ihr Wurzelelement mit ref="wurzel". */
export function useSchranke(knopf: string): { offen: Ref<boolean> } {
  const wurzel = useTemplateRef<HTMLElement>("wurzel");
  const offen = ref(false);
  let schranke: Schranke | undefined;
  const anker = (): void => oeffneFuerAnker(schranke!.el.ownerDocument);
  onMounted(() => {
    schranke = { el: wurzel.value!, knopf, offen };
    schranken.add(schranke);
    anwenden(schranke.el.ownerDocument);
    anker();
    schranke.el.ownerDocument.defaultView?.addEventListener("hashchange", anker);
  });
  watch(offen, () => schranke && anwenden(schranke.el.ownerDocument), { flush: "post" });
  onBeforeUnmount(() => {
    if (!schranke) return;
    const doc = schranke.el.ownerDocument;
    schranken.delete(schranke);
    doc.defaultView?.removeEventListener("hashchange", anker);
    anwenden(doc);
  });
  return { offen };
}
