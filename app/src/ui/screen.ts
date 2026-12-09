import { actor, apps, ratingFor, row, sheetFor, sheetParts, type LineRating } from '../data/model';
import type { Actor, FeatureStatus } from '../data/types';

// On screen, a feature that is not documented reads the same as one that does not apply: N/A. The data keeps
// the difference (the rule leaves both out); gaps for future research are listed in docs/proposed-changes.md.
const STATUS: Record<FeatureStatus, string> = { present: 'Yes', absent: 'No', na: 'N/A', unknown: 'N/A' };

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
const PIPS = 5;

/**
 * Renders the phone's DOM screen: the home grid and each app's Factsheet.
 * A rated line (Attention, for now) shows how likely its effect is, from the app's design features;
 * the other lines count the cases the atlas holds. Tapping a line's header opens it; a feature's
 * "Source" link opens a bottom drawer with the evidence for it.
 */
export class ScreenUI {
  readonly root = $('screen');
  private home = $('home');
  private app = $('app');

  constructor(onOpen: (id: string) => void) {
    const grid = $('grid');
    grid.innerHTML = apps
      .map(
        (e) => `<button class="app-icon" data-id="${e.id}" style="--tint:${e.app!.tint}">
          <span class="tile${e.app!.glyph.length > 2 ? ' small' : ''}">${esc(e.app!.glyph)}</span><span class="label">${esc(e.name)}</span></button>`,
      )
      .join('');
    grid.addEventListener('click', (ev) => {
      const btn = (ev.target as HTMLElement).closest<HTMLElement>('.app-icon');
      if (btn) onOpen(btn.dataset.id!);
    });

    // Only a line's header opens and closes it, so reading or selecting text inside never collapses it.
    // "Source" under a feature opens the bottom drawer with what that feature rests on.
    $('sheet').addEventListener('click', (ev) => {
      const t = ev.target as HTMLElement;
      const src = t.closest<HTMLElement>('.feat-src');
      if (src) { this.openDrawer(src.dataset.feature!); return; }
      const btn = t.closest('.row-btn');
      const row = btn?.closest('.row');
      if (!btn || !row) return;
      const open = row.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    $('drawer-close').addEventListener('click', () => this.closeDrawer());
    $('drawer-backdrop').addEventListener('click', () => this.closeDrawer());
    // Escape closes the drawer first, before it would leave the app.
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && !$('drawer').hidden) { ev.stopImmediatePropagation(); this.closeDrawer(); }
    }, true);

    this.tickClock();
  }

  showHome() {
    this.closeDrawer(true);
    this.shownId = null;
    this.root.classList.remove('in-app');
    this.app.hidden = true;
    this.home.hidden = false;
  }

  private shownId: string | null = null;

  showApp(e: Actor, animateFromIcon: boolean) {
    // Same app already on screen (e.g. entering/leaving explore): keep scroll and expanded rows.
    if (this.shownId === e.id && !this.app.hidden) return;
    this.closeDrawer(true);
    this.shownId = e.id;
    $('app-name').textContent = e.name;
    $('sheet').innerHTML = this.sheetHTML(e);
    $('sheet').scrollTop = 0;
    this.root.classList.add('in-app');

    if (!animateFromIcon || this.app.hidden === false) {
      this.app.hidden = false;
      this.home.hidden = true;
      return;
    }
    // Zoom the app out of its icon, iOS-style.
    const icon = this.home.querySelector<HTMLElement>(`[data-id="${e.id}"] .tile`);
    if (icon) {
      const ox = icon.offsetLeft + icon.offsetWidth / 2 + (icon.offsetParent as HTMLElement).offsetLeft;
      const oy = icon.offsetTop + icon.offsetHeight / 2 + (icon.offsetParent as HTMLElement).offsetTop;
      this.app.style.transformOrigin = `${ox}px ${oy}px`;
    }
    this.app.classList.add('opening');
    this.app.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => this.app.classList.remove('opening')));
    setTimeout(() => (this.home.hidden = true), 420);
  }

  private sheetHTML(e: Actor): string {
    const sheet = sheetFor(e.id);
    const parts = sheetParts
      .map((part) => {
        const rows = part.lines
          .map((line) => {
            const entry = sheet.get(line.id)!;
            const rated = ratingFor(e.id, line);
            // A rated line shows its level; any other line still shows how many cases the atlas holds.
            const n = rated ? rated.level ?? 0 : entry.cases.length;
            const tone = rated && !rated.observed ? ' inferred' : '';
            const pips = Array.from({ length: PIPS }, (_, i) => `<span class="pip${i < n ? ' on' + tone : ''}"></span>`).join('');
            const links = entry.cases
              .map((c) => `<button class="case-link" data-act="case" data-id="${c.id}">${esc(c.title)} <span aria-hidden="true">›</span></button>`)
              .join('');
            const basis = rated
              ? this.ratingHTML(rated)
              : n
                ? `<p class="row-src">${plural(entry.sources, 'source')} behind ${n === 1 ? 'this case' : 'these cases'}.</p>`
                : `<p class="row-src">The atlas holds no case on this yet. That is not a finding that there is nothing to find.</p>`;
            const owned = entry.owners.length ? `<p class="row-src">Owned by ${esc(entry.owners.join(', then '))}.</p>` : '';
            const value = rated && rated.level === null
              ? '<span class="row-na">N/A</span>'
              : `<span class="pips" aria-hidden="true">${pips}</span>`;
            return `<div class="row${n ? '' : ' none'}"><button class="row-btn" aria-expanded="false">
                <span class="row-name">${esc(line.name)}</span>
                ${value}
                <span class="caret" aria-hidden="true">›</span>
              </button><div class="row-def"><p>${esc(line.definition)}</p>${owned}${basis}${links}</div></div>`;
          })
          .join('');
        return `<div class="cat-name">${esc(part.part)}</div><div class="rule-m"></div>${rows}`;
      })
      .join('');

    return `<div class="label-box">
        <p class="label-title">Factsheet</p>
        <div class="rule-xl"></div>
        <p class="summary">${esc(e.app!.summary)}</p><div class="rule-m"></div>
        ${parts}
      </div>
      <p class="footnote">${this.footnote()}</p>`;
  }

  /** The footnote says what the bars mean, for the lines that are rated and for those that still count cases. */
  private footnote(): string {
    const lines = sheetParts.flatMap((p) => p.lines);
    const rated = lines.filter((l) => l.rating).map((l) => l.name);
    const counted = lines.length - rated.length;
    const what = rated.length === 1 ? `${rated[0]} is rated` : rated.length === lines.length ? 'Every line is rated' : `${rated.slice(0, -1).join(', ')} and ${rated[rated.length - 1]} are rated`;
    return `${esc(what)} from the app's design, business and ownership: dark bars where it has been seen on this app, grey where it is inferred, N/A where it is not rated.`
      + (counted ? ` The other ${counted === 1 ? 'line still counts' : 'lines still count'} the cases the atlas holds, not how harmful the app is.` : '')
      + ' Tap a line to see why.';
  }

  /** What a rated line rests on: each feature and whether the app has it, then whether the effect has been seen. */
  private ratingHTML(r: LineRating): string {
    const items = r.facts
      .map(({ feature, fact }) => {
        const n = fact.status === 'present' || fact.status === 'absent' ? fact.evidence.length : 0;
        const link = n ? `<button class="feat-src" data-feature="${feature.id}">${n === 1 ? 'Source' : 'Sources'}</button>` : '';
        return `<li><span class="feat-name">${esc(feature.name)}${feature.kind === 'safeguard' ? ' (safeguard)' : ''}</span>
          <span class="feat-st st-${fact.status}">${STATUS[fact.status]}</span>${link}</li>`;
      })
      .join('');
    const verdict = r.level === null ? '' : r.observed ? 'Seen on this app in the cases below.' : 'Inferred from design: no case on this app shows it.';
    return `<ul class="feats">${items}</ul>${verdict ? `<p class="row-src">${verdict}</p>` : ''}`;
  }

  // ---------- Bottom drawer: what one feature rests on, for the app on screen ----------

  private openDrawer(featureId: string) {
    const app = this.shownId ? actor(this.shownId) : undefined;
    const line = sheetParts.flatMap((p) => p.lines).find((l) => l.rating && ratingFor(app!.id, l)?.facts.some((x) => x.feature.id === featureId));
    const item = line && ratingFor(app!.id, line)?.facts.find((x) => x.feature.id === featureId);
    if (!app || !item) return;
    const { feature, fact } = item;
    const sources = (ids: string[]) => ids
      .map((id) => row(id))
      .filter((r) => !!r)
      .map((r) => `<li><a href="${esc(r!.url)}" target="_blank" rel="noopener noreferrer">${esc(r!.source)}</a>
          <span class="dr-grade">${esc(r!.confidence)} · ${r!.id}</span><p>${esc(r!.fact)}</p></li>`)
      .join('');
    $('drawer-title').textContent = feature.name;
    $('drawer-body').innerHTML = `
      <h3>What the feature is</h3><p class="dr-note">${esc(feature.definition)}</p>
      <p class="dr-status"><span class="feat-st st-${fact.status}">${STATUS[fact.status]}</span> on ${esc(app.name)}</p>
      ${fact.note ? `<p class="dr-note">${esc(fact.note)}</p>` : ''}
      ${fact.evidence.length ? `<h3>Sources for ${esc(app.name)}</h3><ul class="dr-src">${sources(fact.evidence)}</ul>` : ''}
      <h3>Research behind it</h3><ul class="dr-src">${sources(feature.evidence)}</ul>`;
    $('drawer-body').scrollTop = 0;
    $('drawer-backdrop').hidden = $('drawer').hidden = false;
    // Next frame, so the slide-in transition runs from the closed position.
    requestAnimationFrame(() => requestAnimationFrame(() => this.app.classList.add('drawer-open')));
    $('drawer-close').focus({ preventScroll: true });
  }

  private closeDrawer(now = false) {
    if ($('drawer').hidden) return;
    this.app.classList.remove('drawer-open');
    const hide = () => { $('drawer-backdrop').hidden = $('drawer').hidden = true; };
    if (now) hide(); else setTimeout(hide, 260);
  }

  private tickClock() {
    const el = $('clock');
    const set = () => (el.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, ''));
    set();
    setInterval(set, 30_000);
  }
}
