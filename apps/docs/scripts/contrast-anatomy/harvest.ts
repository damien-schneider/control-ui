import type { Page } from "@playwright/test";
import { familyClass } from "../control-anatomy";
import type { ContrastProbe } from "./model";
import type { Paint, PaintRole, PaintRule } from "./paint-map";

type HarvestInput = {
  rules: PaintRule[];
  paints: Paint[];
  /** Selectors that declare each knob, directly or through another knob. */
  knobHosts: Record<string, string[]>;
  anatomyAttributes: string[];
  fillSelectors: string[];
};

export type RouteHarvest = {
  probes: Omit<ContrastProbe, "route">[];
  /** Parts whose knobs the rebuilt chain resolved differently — anatomy the artifact cannot describe. */
  unreproduced: string[];
};

const PAINT_PROPERTY: Record<PaintRole, "color" | "backgroundColor" | "borderColor"> = {
  text: "color",
  fill: "backgroundColor",
  boundary: "borderColor",
};

/** One page holds many copies of the same part, and only distinct anatomies are worth a probe. */
const OCCURRENCES_PER_RULE = 60;

/** A color no skin paints, in the form getComputedStyle serializes it, so a paint that follows a knob reads back verbatim. */
const SENTINEL_PAINT = "rgb(1, 2, 3)";

/** Skins choose whether the document or the page layout's own viewport scrolls, so the scroller is whichever holds the page. */
export function pageScroller(page: Page) {
  return page.evaluateHandle(() => {
    const viewports = [
      ...document.querySelectorAll('[data-control-ui="page-layout"] [data-control-family="scroll-area"][data-slot="viewport"]'),
    ].filter((viewport) => viewport.scrollHeight > viewport.clientHeight);
    const tallest = viewports.sort((left, right) => right.scrollHeight - left.scrollHeight)[0];
    const root = document.scrollingElement ?? document.documentElement;
    return tallest && tallest.scrollHeight > root.scrollHeight ? tallest : root;
  });
}

/**
 * An anatomy holds what the browser paints behind a part, read off the hit stack under the part's own
 * centre: its ancestors, but also the sibling an indicator slides beneath it, and never a wrapper whose
 * box it is positioned outside of. Membership is then narrowed to the selectors core CSS gives a knob or
 * a fill, so the chain describes structure that holds under any skin rather than this page's colors.
 * Each candidate is rebuilt in isolation and kept only when it resolves the same knob values as the original.
 */
export async function harvestRoute(page: Page, input: HarvestInput): Promise<RouteHarvest> {
  const scrollerHandle = await pageScroller(page);
  const scrollerEdges = await scrollerHandle.evaluate((element) => {
    const top = element === document.scrollingElement ? 0 : element.getBoundingClientRect().top;
    return { top, bottom: top + element.clientHeight };
  });
  return page.evaluate(
    ({
      rules,
      paints,
      knobHosts,
      anatomyAttributes,
      fillSelectors,
      paintProperty,
      occurrencesPerRule,
      familyClassPrefix,
      sentinel,
      scroller,
      scrollerBounds,
    }) => {
      const container = document.createElement("div");
      container.style.cssText = "position:fixed;left:-10000px;top:0;width:400px;height:400px";
      document.body.append(container);

      // A sliding highlight lets the pointer through, and hit testing would then leave out what a label rests on.
      const reachableByHitTests = document.createElement("style");
      reachableByHitTests.textContent = "* { pointer-events: auto !important }";
      document.head.append(reachableByHitTests);

      type Node = { attributes: Record<string, string> };

      /**
       * Recipes test href for presence only, so every URL collapses to one anatomy instead of one per link.
       * A canvas grid is dots a pixel wide, which no letter rests on.
       */
      const describedAs: Record<string, string> = { href: "#", "data-grid": "none" };
      const attributesOf = (element: Element) => {
        const attributes: Record<string, string> = {};
        for (const name of anatomyAttributes) {
          const value = element.getAttribute(name);
          if (value !== null) attributes[name] = describedAs[name] ?? value;
        }
        return attributes;
      };

      const matchesAny = (element: Element, selectors: string[]) => selectors.some((selector) => element.matches(selector));

      const windowBounds = { top: 0, bottom: window.innerHeight };
      /** Where a part can be hit: a popup anywhere in the window, page content only inside the scroller. */
      const boundsOf = (element: Element) => (scroller.contains(element) ? scrollerBounds : windowBounds);

      /** Hit testing reads the viewport, so parts are measured a screenful at a time. */
      const bandOf = (element: Element) =>
        Math.floor((element.getBoundingClientRect().top - scrollerBounds.top + scroller.scrollTop) / scroller.clientHeight);

      /** What the browser paints under the part, back to front, with whatever covers it dropped. */
      const stackBehind = (element: Element): Element[] | null => {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        const x = rect.left + rect.width / 2;
        const bounds = boundsOf(element);
        const y = Math.min(Math.max(rect.top + rect.height / 2, bounds.top + 1), bounds.bottom - 1);
        if (x < 0 || x > window.innerWidth || rect.bottom < bounds.top || rect.top > bounds.bottom) return null;
        const stack = document.elementsFromPoint(x, y);
        const self = stack.indexOf(element);
        if (self < 0) return null;
        // A part is listed once more for a pseudo-element that widens its hit area.
        return stack
          .slice(self + 1)
          .filter((node) => node !== element)
          .reverse();
      };

      /** The docs shell around the page is no part of a component, and its fill would stand in for the surface a consumer has. */
      const framesPage = (element: Element) => element.contains(scroller);

      const anatomyOf = (element: Element, hosts: string[]): Node[] | null => {
        const behind = stackBehind(element);
        if (!behind) return null;
        const backdrops = behind.filter((node) => matchesAny(node, hosts) || (matchesAny(node, fillSelectors) && !framesPage(node)));
        return [...backdrops, element].map((node) => ({ attributes: attributesOf(node) }));
      };

      const rebuild = (anatomy: Node[]) => {
        container.replaceChildren();
        let host: HTMLElement = container;
        let leaf: HTMLElement = container;
        for (const node of anatomy) {
          const element = document.createElement("div");
          for (const [name, value] of Object.entries(node.attributes)) element.setAttribute(name, value);
          const family = node.attributes["data-control-family"];
          if (family) element.classList.add(`${familyClassPrefix}${family}`);
          host.append(element);
          host = element;
          leaf = element;
        }
        return leaf;
      };

      /** What the anatomy must reproduce: the knob values the part resolves, not the pixel a consumer may paint over. */
      const knobValues = (element: Element, knobs: string[]) => {
        const style = getComputedStyle(element);
        return knobs.map((knob) => style.getPropertyValue(knob).trim());
      };

      /**
       * A later rule or a consumer utility can win a role, and then this rule's knob describes no pixel here.
       * Equal values prove nothing — an active rule's knob can resolve to the base one on the harvested skin —
       * so the knob is moved and the paint has to move with it. Transitions are held off both ways, or the
       * read would see the old paint and the restore would animate back from the sentinel.
       */
      const paintsFromKnobs = (element: Element, source: Element, knobs: [string, string][]) => {
        if (!(element instanceof HTMLElement || element instanceof SVGElement)) return false;
        if (!(source instanceof HTMLElement || source instanceof SVGElement)) return false;
        const { style } = source;
        const painted = element.style;
        const transition = [painted.getPropertyValue("transition"), painted.getPropertyPriority("transition")];
        painted.setProperty("transition", "none");
        const follows = knobs.every(([role, knob]) => {
          const property = Reflect.get(paintProperty, role);
          const declared = [style.getPropertyValue(knob), style.getPropertyPriority(knob)];
          style.setProperty(knob, sentinel);
          const moved = Reflect.get(getComputedStyle(element), property) === sentinel;
          if (declared[0]) style.setProperty(knob, declared[0], declared[1]);
          else style.removeProperty(knob);
          Reflect.get(getComputedStyle(element), property);
          return moved;
        });
        if (transition[0]) painted.setProperty("transition", transition[0], transition[1]);
        else painted.removeProperty("transition");
        return follows;
      };

      const probes = new Map<string, Omit<ContrastProbe, "route">>();
      const unreproduced = new Set<string>();

      /** Glyphs decide the ratio a part owes: text answers to 4.5:1, a graphic to 3:1. */
      const remember = (key: string, probe: Omit<ContrastProbe, "route">) => {
        const known = probes.get(key);
        if (!known) return probes.set(key, probe);
        return probes.set(key, { ...known, rendersText: known.rendersText || probe.rendersText, state: known.state && probe.state });
      };

      type Rule = (typeof rules)[number];
      type Knobs = Rule["knobs"];
      type Candidate = { rule: Rule; knobs: Knobs; element: Element };

      /** Pressing a part hovers it too. */
      const heldStates = ({ states }: Rule) => new Set(states.includes(":active") ? [...states, ":hover"] : states);

      const paintsDuring = new Map<string, Paint[]>();
      const shownPaints = new Map<string, WeakMap<Element, Paint | null>>();

      /** Every recipe rule weighs the same, so of those that match, the last one shows. */
      const shownPaint = (element: Element, role: "text" | "fill", held: ReadonlySet<string>) => {
        const key = `${role} ${[...held].sort().join()}`;
        const candidates =
          paintsDuring.get(key) ??
          paints.filter((paint) => paint.role === role && paint.states.every((state) => held.has(state))).reverse();
        const known = shownPaints.get(key) ?? new WeakMap<Element, Paint | null>();
        paintsDuring.set(key, candidates);
        shownPaints.set(key, known);
        const shown = known.get(element) ?? candidates.find((paint) => element.matches(paint.live)) ?? null;
        known.set(element, shown);
        return shown;
      };

      /** The harvest cannot hold an interaction, so what a part shows during one is read off the cascade: null when other rules outweigh this one. */
      const knobsShownDuring = (rule: Rule, element: Element): Knobs | null => {
        const held = heldStates(rule);
        const text = shownPaint(element, "text", held);
        const fill = shownPaint(element, "fill", held);
        const shows = (knob: string | undefined, paint: Paint | null) => knob !== undefined && knob === paint?.knob;
        if (!shows(rule.knobs.text, text) && !shows(rule.knobs.fill, fill) && !rule.knobs.boundary) return null;
        const followsText = text?.knob && (text.states.length > 0 || paintsFromKnobs(element, element, [["text", text.knob]]));
        return {
          ...(followsText ? { text: text.knob } : {}),
          ...(fill?.knob ? { fill: fill.knob } : {}),
          ...(rule.knobs.boundary ? { boundary: rule.knobs.boundary } : {}),
        };
      };

      const knobsShown = (rule: Rule, element: Element, source: Element): Knobs | null => {
        if (rule.states.length === 0) return paintsFromKnobs(element, source, Object.entries(rule.knobs)) ? rule.knobs : null;
        return rule.painter || rule.conditional ? rule.knobs : knobsShownDuring(rule, element);
      };

      const paintersOf = (source: Element, painter: string | undefined) =>
        painter === undefined || source.matches(painter) ? [source] : [...source.querySelectorAll(painter)];

      /** Contrast rules exempt what cannot be used. */
      const isDisabled = (element: Element) => element.closest(':disabled, [data-disabled], [aria-disabled="true"]') !== null;

      const candidatesOf = (rule: Rule): Candidate[] =>
        [...document.querySelectorAll(rule.live)]
          .filter((source) => !isDisabled(source))
          .slice(0, occurrencesPerRule)
          .flatMap((source) => paintersOf(source, rule.painter).map((element) => ({ source, element })))
          .flatMap(({ source, element }) => {
            const knobs = knobsShown(rule, element, source);
            const isSet = knobs && knobValues(element, Object.values(knobs)).every((value) => value.length > 0);
            return isSet ? [{ rule, knobs, element }] : [];
          })
          .slice(0, occurrencesPerRule);

      /** A part painted in `currentColor` shows the text color of the closest ancestor that sets one. */
      const inheritedHosts = ({ parentElement: ancestor }: Element): string[] => {
        if (!ancestor) return [];
        const paint = shownPaint(ancestor, "text", new Set());
        if (!paint) return inheritedHosts(ancestor);
        const hosts = [paint.queryable, ...((paint.knob && knobHosts[paint.knob]) || [])];
        const passesOn = paint.knob !== undefined && knobValues(ancestor, [paint.knob])[0] === "currentcolor";
        return passesOn ? [...hosts, ...inheritedHosts(ancestor)] : hosts;
      };

      const isVisuallyHidden = (element: Element) => {
        const { width, height } = element.getBoundingClientRect();
        return width <= 1 && height <= 1 && getComputedStyle(element).overflow !== "visible";
      };

      const isTextVisibleIn = (part: Element, holder: Element | null): boolean =>
        holder === part || (holder !== null && !isVisuallyHidden(holder) && isTextVisibleIn(part, holder.parentElement));

      const drawsPseudoElement = (part: Element) =>
        ["::before", "::after"].some((pseudo) => getComputedStyle(part, pseudo).content !== "none");

      /** A bare box, such as a status dot, has a text color that nothing is drawn in. */
      const isBareBox = (part: Element) =>
        part instanceof HTMLElement &&
        !(part instanceof HTMLInputElement || part instanceof HTMLTextAreaElement) &&
        !paintsVisibleText(part) &&
        [...part.children].every(isVisuallyHidden) &&
        !drawsPseudoElement(part);

      const paintsVisibleText = (part: Element) => {
        const texts = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        while (texts.nextNode()) {
          range.selectNodeContents(texts.currentNode);
          const isRendered = range.toString().trim() !== "" && range.getClientRects().length > 0;
          if (isRendered && isTextVisibleIn(part, texts.currentNode.parentElement)) return true;
        }
        return false;
      };

      const visibleKnobs = ({ knobs, element }: Candidate): Knobs => {
        const { text, ...boxKnobs } = knobs;
        return text && !isBareBox(element) ? knobs : boxKnobs;
      };

      const reproduces = (rebuilt: Element, original: Element, names: string[], inheritsText: boolean) =>
        (!inheritsText || getComputedStyle(rebuilt).color === getComputedStyle(original).color) &&
        knobValues(rebuilt, names).join("|") === knobValues(original, names).join("|");

      const readsInheritedText = (rule: Rule, element: Element, { text }: Knobs) =>
        rule.states.length === 0 && text !== undefined && knobValues(element, [text])[0] === "currentcolor";

      const measure = (candidate: Candidate) => {
        const { rule, element } = candidate;
        const knobs = visibleKnobs(candidate);
        const names = Object.values(knobs);
        if (names.length === 0) return;
        const inheritsText = readsInheritedText(rule, element, knobs);
        const hosts = [
          ...names.flatMap((knob) => knobHosts[knob] ?? []),
          ...(rule.painter ? [rule.queryable] : []),
          ...(inheritsText ? inheritedHosts(element) : []),
        ];
        const anatomy = anatomyOf(element, hosts);
        if (!anatomy) return;
        if (!reproduces(rebuild(anatomy), element, names, inheritsText)) {
          unreproduced.add(rule.queryable);
          return;
        }
        remember(JSON.stringify([knobs, anatomy]), {
          knobs,
          anatomy,
          recipe: rule.recipe,
          rendersText: paintsVisibleText(element),
          state: rule.selector !== rule.queryable,
        });
      };

      const onScreen = (element: Element) => {
        const rect = element.getBoundingClientRect();
        const bounds = boundsOf(element);
        return rect.bottom > bounds.top && rect.top < bounds.bottom;
      };

      // A popup rides the viewport rather than the page, so whatever is already on screen is measured before scrolling moves it.
      const bands = new Map<number, Candidate[]>();
      for (const rule of rules) {
        for (const candidate of candidatesOf(rule)) {
          if (onScreen(candidate.element)) measure(candidate);
          else {
            const band = bandOf(candidate.element);
            bands.set(band, [...(bands.get(band) ?? []), candidate]);
          }
        }
      }

      const resting = scroller.scrollTop;
      for (const [band, candidates] of [...bands.entries()].sort(([left], [right]) => left - right)) {
        scroller.scrollTo({ top: band * scroller.clientHeight, behavior: "instant" });
        for (const candidate of candidates) measure(candidate);
      }
      scroller.scrollTo({ top: resting, behavior: "instant" });

      container.remove();
      reachableByHitTests.remove();
      return { probes: [...probes.values()], unreproduced: [...unreproduced] };
    },
    {
      ...input,
      paintProperty: PAINT_PROPERTY,
      occurrencesPerRule: OCCURRENCES_PER_RULE,
      familyClassPrefix: familyClass(""),
      sentinel: SENTINEL_PAINT,
      scroller: scrollerHandle,
      scrollerBounds: scrollerEdges,
    },
  );
}
