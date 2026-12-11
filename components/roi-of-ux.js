/* ROI of UX – React-18-Komponenten (ESM). Gleiche API wie das frühere bundle.js unter window.RoiOfUx.
   Stil und Farbmodus kommen ausschließlich aus CSS-Variablen (dist/tokens.css, components/roi-of-ux.css). */
import React from 'react';

var h = React.createElement;
function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
function rest(p, keys) { var o = {}; for (var k in p) if (keys.indexOf(k) < 0) o[k] = p[k]; return o; }
var line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
function Check(size) { return h('svg', Object.assign({ width: size, height: size, viewBox: '0 0 16 16' }, line, { strokeWidth: 2.2 }), h('path', { d: 'M3 8.5l3 3 7-7' })); }
function Arrow() { return h('svg', Object.assign({ className: 'rx-arrow', width: 24, height: 24, viewBox: '0 0 24 24' }, line), h('path', { d: 'M5 12h14M13 6l6 6-6 6' })); }
function Info20() { return h('svg', Object.assign({ className: 'rx-info', width: 20, height: 20, viewBox: '0 0 24 24' }, line), h('circle', { cx: 12, cy: 12, r: 9 }), h('path', { d: 'M12 8v5M12 16.5v.5' })); }

/* Material Symbols (Google, Apache 2.0), outlined 400, eingebettet. */
var M = { viewBox: '0 -960 960 960', fill: 'currentColor', 'aria-hidden': true };
var PATH = {
  trending_up: 'm123-240-43-43 292-291 167 167 241-241H653v-60h227v227h-59v-123L538-321 371-488 123-240Z',
  savings: 'M668.5-531.5Q680-543 680-560t-11.5-28.5Q657-600 640-600t-28.5 11.5Q600-577 600-560t11.5 28.5Q623-520 640-520t28.5-11.5ZM320-620h200v-60H320v60ZM180-120q-34-114-67-227.5T80-580q0-92 64-156t156-64h200q29-38 70.5-59t89.5-21q25 0 42.5 17.5T720-820q0 6-1.5 12t-3.5 11q-4 11-7.5 22.5T702-751l91 91h87v279l-113 37-67 224H480v-80h-80v80H180Zm45-60h115v-80h200v80h115l63-210 102-35v-175h-52L640-728q1-25 6.5-48.5T658-824q-38 10-72 29.5T534-740H300q-66.29 0-113.14 46.86Q140-646.29 140-580q0 103.16 29 201.58Q198-280 225-180Zm255-322Z',
  info: 'M453-280h60v-240h-60v240Zm50.5-323.2q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z'
};
function Sym(name, size) { return h('svg', Object.assign({ key: name, width: size, height: size }, M), h('path', { d: PATH[name] })); }

function Button(p) {
  var props = rest(p, ['variant', 'size', 'className', 'children', 'href']);
  props.className = cx('rx-btn', 'rx-btn-' + (p.variant || 'secondary'), p.size === 'lg' && 'rx-btn-lg', p.className);
  if (p.href) { props.href = p.href; return h('a', props, p.children); }
  props.type = props.type || 'button';
  return h('button', props, p.children);
}
function TextLink(p) { var props = rest(p, ['className', 'children']); props.className = cx('rx-link', p.className); return h('a', props, p.children); }

/** KPI-Typ: trending_up (umsatzsteigernd), savings (kostensenkend). */
function KpiIcons(p) {
  var t = p.type || 'revenue', s = p.size || 18;
  return h('span', { className: 'rx-kpi-icons', 'aria-hidden': true }, (t === 'revenue' || t === 'both') ? Sym('trending_up', s) : null, (t === 'cost' || t === 'both') ? Sym('savings', s) : null);
}
var TYPE_LABEL = { revenue: 'umsatzsteigernd', cost: 'kostensenkend', both: 'umsatzsteigernd & kostensenkend' };

/** Info-Icon mit blauem Tooltip: Hover, Fokus, Antippen; Escape schließt. */
function InfoTip(p) {
  var st = React.useState(!!p.defaultOpen), open = st[0], setOpen = st[1];
  var id = React.useId();
  React.useEffect(function () {
    if (!open) return;
    var k = function (e) { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    return function () { window.removeEventListener('keydown', k); };
  }, [open]);
  return h('span', { className: 'rx-infotip', onMouseEnter: function () { setOpen(true); }, onMouseLeave: function () { setOpen(!!p.defaultOpen); } },
    h('button', { type: 'button', className: 'rx-info-btn', 'aria-label': 'Was ist ' + p.label + '?', 'aria-describedby': id, 'aria-expanded': open,
      onClick: function () { setOpen(true); }, onFocus: function () { setOpen(true); }, onBlur: function () { setOpen(!!p.defaultOpen); } }, Sym('info', 18)),
    h('span', { role: 'tooltip', id: id, className: 'rx-tip', hidden: !open }, h('strong', null, p.label), ' ', p.text));
}

function Chip(p) {
  var props = rest(p, ['selected', 'kpiType', 'info', 'className', 'children']);
  props.type = 'button'; props.className = cx('rx-chip', p.className); props['aria-pressed'] = !!p.selected;
  var chip = h('button', props, p.selected ? Check(16) : null, p.kpiType ? KpiIcons({ type: p.kpiType }) : null, h('span', null, p.children),
    p.kpiType ? h('span', { className: 'rx-sr' }, '(' + TYPE_LABEL[p.kpiType] + ')') : null);
  return p.info ? h('span', { className: 'rx-chip-item' }, chip, h(InfoTip, { label: p.children, text: p.info })) : chip;
}

function SelectCard(p) {
  var props = rest(p, ['selected', 'label', 'meta', 'kpiType', 'info', 'className']);
  props.type = 'button'; props.className = cx('rx-card', p.className); props['aria-pressed'] = !!p.selected;
  var card = h('button', props,
    h('span', null, h('span', { className: 'rx-card-label' }, p.label),
      p.meta ? h('span', { className: 'rx-card-meta' }, p.kpiType ? KpiIcons({ type: p.kpiType, size: 16 }) : null, h('span', null, p.meta)) : null),
    h('span', { className: 'rx-radio', 'aria-hidden': true }, p.selected ? Check(12) : null));
  return h('span', { className: cx('rx-card-item', p.info && 'has-info') }, card, p.info ? h(InfoTip, { label: p.label, text: p.info }) : null);
}

function Badge(p) { return h('span', { className: cx('rx-badge', 'rx-badge-' + (p.tone || 'neutral'), p.dot && 'rx-badge-dot') }, p.children); }

/** Wirkungskette: gewählte Glieder gelb hervorgehoben. */
function Chain(p) {
  var kinds = [['Maßnahme', p.measure], ['Wirkung', p.effect], ['Business-KPI', p.kpi]];
  return h('ol', { className: cx('rx-chain', p.vertical && 'rx-chain-v'), 'aria-label': 'Wirkungskette' },
    kinds.map(function (k, i) {
      return h('li', { key: i }, i > 0 ? Arrow() : null,
        h('span', { className: cx('rx-tok', k[1] && 'rx-tok-filled') }, h('span', { className: 'rx-tok-kind' }, k[0]), h('span', { className: 'rx-tok-label' }, k[1] || 'offen')));
    }));
}

function Notice(p) { return h('div', { className: 'rx-notice', role: p.role }, Info20(), h('p', { className: 'rx-notice-title' }, p.title)); }

function TopicCard(p) {
  return h('a', { className: cx('rx-topic', p.className), href: p.href || '#' },
    h('span', { className: 'rx-topic-title' }, p.title),
    h('span', { className: 'rx-topic-text' }, p.text),
    h('span', { className: 'rx-topic-foot' }, p.soon ? Badge({ tone: 'highlight', children: 'Bald' }) : h('span'), Arrow()));
}

/** Vollflächiges Band in Gelb oder Blau mit Rasterpunkten. */
function Band(p) {
  return h('section', { className: cx('rx-band', 'rx-band-' + (p.tone || 'yellow'), p.className) },
    p.title ? h('h2', { className: 'rx-band-title' }, p.title) : null, p.text ? h('p', { className: 'rx-band-text' }, p.text) : null, p.children);
}

/** Cover: Titel mit Illustration (Blöcke und Kettenmotiv). Die Illustration folgt --show-illustration. */
function Cover(p) {
  var art = h('div', { className: 'rx-cover-art', 'aria-hidden': true },
    h('svg', { viewBox: '0 0 480 288', width: 480, height: 288 },
      h('rect', { className: 'mk-yellow', x: 16, y: -16, width: 176, height: 248, rx: 16 }),
      h('rect', { className: 'mk-red', x: 208, y: -16, width: 96, height: 48, rx: 16 }),
      h('rect', { className: 'mk-tint', x: 320, y: -16, width: 176, height: 48, rx: 16 }),
      h('rect', { className: 'mk-blue', x: 208, y: 48, width: 288, height: 184, rx: 16 }),
      h('rect', { className: 'mk-red', x: 80, y: 173, width: 32, height: 6, rx: 3 }),
      h('rect', { className: 'mk-red', x: 160, y: 173, width: 80, height: 6, rx: 3 }),
      h('circle', { className: 'mk-cut', cx: 60, cy: 176, r: 20 }),
      h('circle', { className: 'mk-cut', cx: 140, cy: 176, r: 20 }),
      h('circle', { className: 'mk-cut', cx: 264, cy: 176, r: 20 })));
  return h('div', { className: 'rx-cover' }, art,
    h('div', { className: 'rx-cover-words' },
      h(p.as || 'h1', { className: 'rx-cover-name' }, p.title || 'ROI of UX'),
      h('p', { className: 'rx-cover-tag' }, p.tagline || 'Design-Wirkung in der Sprache des Managements.')));
}

export { Button, TextLink, Chip, SelectCard, Badge, KpiIcons, InfoTip, Chain, Notice, TopicCard, Band, Cover };
var RoiOfUx = { Button: Button, TextLink: TextLink, Chip: Chip, SelectCard: SelectCard, Badge: Badge, KpiIcons: KpiIcons, InfoTip: InfoTip, Chain: Chain, Notice: Notice, TopicCard: TopicCard, Band: Band, Cover: Cover };
export default RoiOfUx;
