#!/usr/bin/env node
/**
 * One-time converter: Webflow HTML export (legacy/html) -> React page components (src/pages).
 *
 * - <head> metadata, stylesheets and JSON-LD move into <PageHead />.
 * - <body> markup is kept 1:1 (class -> className, style strings -> objects, etc.).
 * - Internal .html links become react-router <Link>s; local asset paths become root-absolute.
 * - Webflow <script> tags are not converted; they are listed in conversion-report.json for porting.
 *
 * Run: npm run convert:html
 */
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DomUtils, parseDocument } from 'htmlparser2';
import { decodeHTML } from 'entities';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SOURCE_DIR = join(ROOT, 'legacy/html');
const PAGES_DIR = join(ROOT, 'src/pages');
const ROUTES_FILE = join(ROOT, 'src/app/routes.ts');
const REPORT_FILE = join(ROOT, 'scripts/conversion-report.json');

/** Page keys (path without .html) that get a hand-picked component name. */
const SPECIAL_NAMES = { index: 'Home', 404: 'NotFound', 401: 'PasswordProtected' };

/** Pages intentionally left out of the React app. */
const EXCLUDED_PAGES = new Set(['checkout']);

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'source', 'track', 'wbr',
]);

const BOOLEAN_ATTRS = new Set([
  'allowfullscreen', 'async', 'autofocus', 'autoplay', 'checked', 'controls', 'default', 'defer',
  'disabled', 'hidden', 'inert', 'itemscope', 'loop', 'multiple', 'muted', 'novalidate', 'open',
  'playsinline', 'readonly', 'required', 'reversed', 'selected',
]);

/** HTML attribute name -> React prop name, where camelCasing alone is not enough. */
const ATTR_NAMES = {
  accesskey: 'accessKey',
  'accept-charset': 'acceptCharset',
  allowfullscreen: 'allowFullScreen',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  autoplay: 'autoPlay',
  cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing',
  charset: 'charSet',
  class: 'className',
  colspan: 'colSpan',
  contenteditable: 'contentEditable',
  crossorigin: 'crossOrigin',
  datetime: 'dateTime',
  enctype: 'encType',
  for: 'htmlFor',
  formaction: 'formAction',
  formnovalidate: 'formNoValidate',
  frameborder: 'frameBorder',
  fetchpriority: 'fetchPriority',
  'http-equiv': 'httpEquiv',
  hreflang: 'hrefLang',
  inputmode: 'inputMode',
  itemprop: 'itemProp',
  itemscope: 'itemScope',
  itemtype: 'itemType',
  maxlength: 'maxLength',
  minlength: 'minLength',
  nomodule: 'noModule',
  novalidate: 'noValidate',
  playsinline: 'playsInline',
  readonly: 'readOnly',
  referrerpolicy: 'referrerPolicy',
  rowspan: 'rowSpan',
  spellcheck: 'spellCheck',
  srcdoc: 'srcDoc',
  srcset: 'srcSet',
  tabindex: 'tabIndex',
  usemap: 'useMap',
  'xlink:href': 'href',
  basefrequency: 'baseFrequency',
  clippathunits: 'clipPathUnits',
  gradienttransform: 'gradientTransform',
  gradientunits: 'gradientUnits',
  lengthadjust: 'lengthAdjust',
  patternunits: 'patternUnits',
  preserveaspectratio: 'preserveAspectRatio',
  startoffset: 'startOffset',
  stddeviation: 'stdDeviation',
  textlength: 'textLength',
  viewbox: 'viewBox',
};

/** Hyphenated SVG presentation attributes that React expects in camelCase. */
const SVG_HYPHEN_ATTRS = new Set([
  'alignment-baseline', 'baseline-shift', 'clip-path', 'clip-rule', 'color-interpolation',
  'color-interpolation-filters', 'color-profile', 'color-rendering', 'dominant-baseline',
  'enable-background', 'fill-opacity', 'fill-rule', 'flood-color', 'flood-opacity', 'font-family',
  'font-size', 'font-size-adjust', 'font-stretch', 'font-style', 'font-variant', 'font-weight',
  'glyph-name', 'image-rendering', 'letter-spacing', 'lighting-color', 'marker-end', 'marker-mid',
  'marker-start', 'paint-order', 'pointer-events', 'shape-rendering', 'stop-color', 'stop-opacity',
  'stroke-dasharray', 'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit',
  'stroke-opacity', 'stroke-width', 'text-anchor', 'text-decoration', 'text-rendering',
  'unicode-bidi', 'vector-effect', 'word-spacing', 'writing-mode',
]);

/** Attributes whose value is a file path that must resolve from the site root. */
/** Attributes React types as numbers; a numeric HTML value becomes a JSX number. */
const NUMERIC_ATTRS = new Set(['colSpan', 'maxLength', 'minLength', 'rowSpan', 'size', 'span', 'start', 'tabIndex']);

const URL_ATTRS = new Set(['src', 'poster', 'href', 'data-src']);

const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const norm = (p) => {
  const n = posix.normalize(p);
  return n === '.' ? '' : n;
};
const isExternal = (v) => /^([a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(v);

const pascal = (s) =>
  s
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');

/** Make a site-root-absolute URL for a value written relative to the page's folder. */
function localUrl(value, dir) {
  const v = value.trim();
  if (!v || isExternal(v)) return value;
  const [, path, suffix] = v.match(/^([^?#]*)(.*)$/);
  return '/' + norm(posix.join(dir, path)) + suffix;
}

function rewriteSrcset(value, dir) {
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((candidate) => {
      const [url, ...descriptors] = candidate.split(/\s+/);
      return [localUrl(url, dir), ...descriptors].join(' ');
    })
    .join(', ');
}

function rewriteCssUrls(css, dir) {
  return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (_, q, u) => `url(${q}${localUrl(u, dir)}${q})`);
}

/** Split CSS declarations on ';' that are not inside parentheses or quotes. */
function splitDeclarations(css) {
  const out = [];
  let depth = 0;
  let quote = null;
  let cur = '';
  for (const ch of css) {
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '(') {
      depth++;
    } else if (ch === ')') {
      depth--;
    } else if (ch === ';' && depth === 0) {
      out.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  out.push(cur);
  return out.map((d) => d.trim()).filter(Boolean);
}

function styleObject(css, dir, report) {
  const pairs = [];
  for (const decl of splitDeclarations(decodeHTML(css))) {
    const idx = decl.indexOf(':');
    if (idx === -1) continue;
    const prop = decl.slice(0, idx).trim().toLowerCase();
    let value = decl.slice(idx + 1).trim();
    if (/!important$/i.test(value)) {
      value = value.replace(/\s*!important$/i, '');
      report.importantStyles++;
    }
    let key;
    if (prop.startsWith('--')) key = JSON.stringify(prop);
    else if (prop.startsWith('-ms-')) key = camel(prop.slice(1));
    else key = camel(prop);
    if (!prop.startsWith('--') && !/^[a-zA-Z]+$/.test(key)) key = JSON.stringify(key);
    pairs.push(`${key}: ${JSON.stringify(rewriteCssUrls(value, dir))}`);
  }
  return `{ ${pairs.join(', ')} }`;
}

/** Raw HTML text (entities still encoded) -> JSX text. Keeps HTML whitespace rules. */
function jsxText(raw, ctx) {
  if (ctx.preformatted) return `{${JSON.stringify(decodeHTML(raw))}}`;
  const text = raw.replace(/[ \t\n\r\f]+/g, ' ');
  if (text.trim() === '') return text === '' ? '' : '{" "}';
  const lead = text.startsWith(' ');
  const trail = text.endsWith(' ');
  const core = text.slice(lead ? 1 : 0, trail ? -1 : undefined);
  const escaped = core.replace(/[{}<>]/g, (c) => ({ '{': '{"{"}', '}': '{"}"}', '<': '&lt;', '>': '&gt;' })[c]);
  return (lead ? '{" "}' : '') + escaped + (trail ? '{" "}' : '');
}

/** Internal link -> router path (with query/hash), or null when the target is not a page we generate. */
function internalRoute(href, pageDir, routeByKey) {
  const [, path, suffix] = href.match(/^([^?#]*)(.*)$/);
  if (!path || /^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return null;
  const base = path.startsWith('/') ? path.slice(1) : posix.join(pageDir, path);
  let key = norm(base).replace(/\/+$/, '').replace(/\.html$/, '');
  if (key === '') key = 'index';
  const route = routeByKey.get(key);
  if (!route) return null;
  return route + suffix;
}

function attrsToJsx(node, ctx) {
  const parts = [];
  for (const [rawName, rawValue] of Object.entries(node.attribs)) {
    const lower = rawName.toLowerCase();
    if (lower.startsWith('on')) {
      ctx.report.droppedHandlers.push(`${lower} on <${node.name}>`);
      continue;
    }
    if (!(lower in ATTR_NAMES) && (lower.startsWith('xmlns') || lower.includes(':'))) continue;
    if (ctx.isLink && lower === 'href') continue;

    let name = ATTR_NAMES[lower] ?? (SVG_HYPHEN_ATTRS.has(lower) ? camel(lower) : lower);
    if (name === 'value' && ['input', 'textarea', 'select'].includes(node.name)) name = 'defaultValue';
    if (name === 'checked' && node.name === 'input') name = 'defaultChecked';
    if (name === 'value' && node.name === 'a') name = 'data-value';

    if (lower === 'style') {
      parts.push(`style={${styleObject(rawValue, ctx.dir, ctx.report)}}`);
      continue;
    }
    if (BOOLEAN_ATTRS.has(lower) && ['', 'true', lower].includes(rawValue.toLowerCase())) {
      parts.push(name);
      continue;
    }
    if (NUMERIC_ATTRS.has(name) && /^-?\d+$/.test(rawValue)) {
      parts.push(`${name}={${Number(rawValue)}}`);
      continue;
    }

    let value = rawValue;
    if (URL_ATTRS.has(lower)) value = localUrl(value, ctx.dir);
    if (lower === 'srcset' || lower === 'data-srcset') value = rewriteSrcset(value, ctx.dir);
    parts.push(`${name}="${value.replace(/"/g, '&quot;')}"`);
  }
  if (ctx.isLink) {
    parts.unshift(`to={${JSON.stringify(ctx.linkTo)}}`);
  }
  return parts.length ? ' ' + parts.join(' ') : '';
}

function emit(node, ctx) {
  switch (node.type) {
    case 'text':
      return jsxText(node.data, ctx);
    case 'script': {
      const entry = scriptEntry(node, ctx);
      if (entry) ctx.runtime.push(entry);
      return '';
    }
    case 'style':
      return `<style dangerouslySetInnerHTML={{ __html: ${JSON.stringify(DomUtils.textContent(node))} }} />`;
    case 'tag': {
      const name = node.name;
      let linkTo = null;
      if (name === 'a' && node.attribs.href) {
        linkTo = internalRoute(decodeHTML(node.attribs.href), ctx.dir, ctx.routeByKey);
        if (linkTo) ctx.report.links++;
        else if (/\.html([?#]|$)/.test(node.attribs.href)) ctx.report.unresolvedHtmlLinks.push(node.attribs.href);
      }
      const tag = linkTo ? 'Link' : name;
      const childCtx = {
        ...ctx,
        isLink: Boolean(linkTo),
        linkTo,
        tag: name,
        preformatted: ctx.preformatted || name === 'pre' || name === 'textarea',
      };
      const attrs = attrsToJsx(node, childCtx);
      if (VOID_TAGS.has(name)) return `<${tag}${attrs} />`;
      const inner = node.children.map((child) => emit(child, childCtx)).join('');
      return `<${tag}${attrs}>${inner}</${tag}>`;
    }
    default:
      return '';
  }
}

const JS_SCRIPT_TYPES = new Set(['', 'text/javascript', 'application/javascript', 'module']);

/** A <script> as a runtime entry: a file under /public or inline code. Null for data blocks such as JSON-LD. */
function scriptEntry(node, ctx) {
  if (!JS_SCRIPT_TYPES.has((node.attribs.type ?? '').toLowerCase())) return null;
  if (node.attribs.src) return { src: localUrl(decodeHTML(node.attribs.src), ctx.dir) };
  return { code: DomUtils.textContent(node) };
}

function findFirst(nodes, name) {
  return DomUtils.findOne((el) => el.name === name, nodes, true);
}

function extractHead(doc, dir, runtime) {
  const head = findFirst(doc.children, 'head');
  const meta = [];
  const links = [];
  const stylesheets = [];
  const headStyles = [];
  const jsonLd = [];
  let title = '';

  for (const node of head?.children ?? []) {
    if (node.type !== 'tag' && node.type !== 'script' && node.type !== 'style') continue;
    if (node.name === 'title') {
      title = decodeHTML(DomUtils.textContent(node)).trim();
    } else if (node.name === 'meta') {
      const attrs = {};
      for (const [k, v] of Object.entries(node.attribs)) attrs[ATTR_NAMES[k] ?? camel(k)] = decodeHTML(v);
      meta.push(attrs);
    } else if (node.name === 'link') {
      const rel = (node.attribs.rel ?? '').toLowerCase();
      const href = node.attribs.href ? decodeHTML(node.attribs.href) : undefined;
      if (rel === 'stylesheet' && href) {
        stylesheets.push(localUrl(href, dir));
      } else {
        const attrs = {};
        for (const [k, v] of Object.entries(node.attribs)) {
          const decoded = decodeHTML(v);
          attrs[ATTR_NAMES[k] ?? camel(k)] = k === 'href' ? localUrl(decoded, dir) : decoded;
        }
        links.push(attrs);
      }
    } else if (node.name === 'style') {
      headStyles.push(rewriteCssUrls(DomUtils.textContent(node), dir));
    } else if (node.name === 'script') {
      if ((node.attribs.type ?? '') === 'application/ld+json') jsonLd.push(DomUtils.textContent(node).trim());
      else {
        const entry = scriptEntry(node, { dir });
        if (entry) runtime.push(entry);
      }
    }
  }
  return { title, meta, links, stylesheets, headStyles, jsonLd };
}

function walkHtml(dir = SOURCE_DIR, prefix = '') {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = prefix ? `${prefix}/${entry}` : entry;
    if (statSync(full).isDirectory()) files.push(...walkHtml(full, rel));
    else if (entry.endsWith('.html')) files.push(rel);
  }
  return files.sort();
}

function componentInfo(key) {
  const segments = key.split('/');
  const last = segments.pop();
  const name = SPECIAL_NAMES[last] ?? pascal(last);
  const folder = segments.join('/');
  return {
    name: `${name}Page`,
    file: join(PAGES_DIR, folder, `${name}Page.tsx`),
    importPath: `@/pages/${folder ? folder + '/' : ''}${name}Page`,
  };
}

function routeFor(key) {
  if (key === 'index') return '/';
  return `/${key}`;
}

function convertPage(relFile, routeByKey) {
  const key = relFile.replace(/\.html$/, '');
  const dir = posix.dirname(relFile) === '.' ? '' : posix.dirname(relFile);
  const source = readFileSync(join(SOURCE_DIR, relFile), 'utf8');
  const doc = parseDocument(source, { decodeEntities: false, recognizeSelfClosing: true });

  const report = {
    file: relFile,
    droppedHandlers: [],
    scripts: 0,
    importantStyles: 0,
    links: 0,
    unresolvedHtmlLinks: [],
  };

  const runtime = [];
  const head = extractHead(doc, dir, runtime);
  const body = findFirst(doc.children, 'body');
  const bodyClass = decodeHTML(body?.attribs.class ?? '');
  const ctx = { dir, report, runtime, routeByKey, isLink: false, linkTo: null, tag: 'body', preformatted: false };
  const markup = (body?.children ?? []).map((child) => emit(child, ctx)).join('');

  const { name, file, importPath } = componentInfo(key);
  const usesLink = markup.includes('<Link ');
  const imports = [
    ...(usesLink ? ["import { Link } from 'react-router-dom';"] : []),
    "import { PageHead, type RuntimeScript } from '@/components/PageHead';",
  ].join('\n');
  const runtimeConst = `const runtimeScripts: RuntimeScript[] = ${JSON.stringify(runtime)};`;

  const source2 = `${imports}

${runtimeConst}

export default function ${name}() {
  return (
    <>
      <PageHead
        title={${JSON.stringify(head.title)}}
        bodyClass={${JSON.stringify(bodyClass)}}
        meta={${JSON.stringify(head.meta)}}
        links={${JSON.stringify(head.links)}}
        stylesheets={${JSON.stringify(head.stylesheets)}}
        headStyles={${JSON.stringify(head.headStyles)}}
        jsonLd={${JSON.stringify(head.jsonLd)}}
        scripts={runtimeScripts}
      />
      ${markup}
    </>
  );
}
`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source2);
  report.scripts = runtime.length;
  return { key, report, component: name, importPath, route: routeFor(key) };
}

function writeRoutes(pages) {
  const notFound = pages.find((p) => p.key === '404');
  const entries = [...pages]
    .sort((a, b) => a.route.localeCompare(b.route))
    .map((p) => `  { path: ${JSON.stringify(p.route)}, component: lazy(() => import(${JSON.stringify(p.importPath)})) },`);
  // Unknown URLs render the Webflow 404 design, as the static host would.
  entries.push(`  { path: '*', component: lazy(() => import(${JSON.stringify(notFound.importPath)})) },`);
  writeFileSync(
    ROUTES_FILE,
    `// Generated by scripts/convert-html.mjs. Add new pages here by hand after conversion.
import { lazy, type ComponentType } from 'react';

export interface AppRoute {
  path: string;
  component: ComponentType;
}

export const routes: AppRoute[] = [
${entries.join('\n')}
];
`,
  );
}

function main() {
  const files = walkHtml().filter((rel) => !EXCLUDED_PAGES.has(rel.replace(/\.html$/, '')));
  const routeByKey = new Map();
  for (const rel of files) {
    const key = rel.replace(/\.html$/, '');
    routeByKey.set(key, routeFor(key));
  }

  const pages = files.map((rel) => convertPage(rel, routeByKey));
  writeRoutes(pages);
  writeFileSync(REPORT_FILE, JSON.stringify(pages.map((p) => p.report), null, 2));

  const totals = pages.reduce(
    (t, p) => ({
      links: t.links + p.report.links,
      scripts: t.scripts + p.report.scripts,
      handlers: t.handlers + p.report.droppedHandlers.length,
      unresolved: t.unresolved + p.report.unresolvedHtmlLinks.length,
    }),
    { links: 0, scripts: 0, handlers: 0, unresolved: 0 },
  );
  console.log(`Converted ${pages.length} pages`, totals);
}

main();
