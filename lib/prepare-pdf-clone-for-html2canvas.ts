/**
 * html2canvas parses author stylesheets AND some getComputedStyle() serializations
 * that use lab()/oklch(). It also always parses iframe documentElement/body backgrounds.
 *
 * With `foreignObjectRendering: true`, html2canvas sets `copyStyles: true` on the cloner,
 * which re-injects modern color syntax — keep that disabled.
 *
 * Strategy: snapshot computed styles, strip all author sheets + adopted sheets, force
 * html/body to hex white, inline sanitized computed values, then strip any remaining lab().
 */

const MODERN_COLOR_RE = /lab\(|oklch\(|lch\(|color-mix\(|color\(display-p3|color\(srgb/i;

function clearAdoptedStyleSheets(root: unknown): void {
  const list = (root as { adoptedStyleSheets?: CSSStyleSheetList }).adoptedStyleSheets;
  if (!list?.length) return;
  try {
    for (const sheet of Array.from(list)) {
      try {
        sheet.replaceSync('');
      } catch {
        /* ignore */
      }
    }
  } catch {
    /* not mutable in this engine */
  }
}

/** Best-effort sRGB string (canvas resolves lab/oklch in supporting browsers). */
function canonicalizeColor(value: string, doc: Document): string {
  const t = value.trim();
  if (!t || t === 'transparent') return 'transparent';
  if (/^(rgb|rgba|#|hsl)a?\(/i.test(t) && !MODERN_COLOR_RE.test(t)) return t;

  try {
    const c = doc.createElement('canvas');
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext('2d');
    if (!ctx) return '#000000';
    ctx.fillStyle = '#000000';
    ctx.fillStyle = t;
    const out = String(ctx.fillStyle);
    if (out.startsWith('#') || out.startsWith('rgb')) return out;
  } catch {
    /* noop */
  }
  return '#000000';
}

function sanitizeCSSValue(name: string, val: string, doc: Document): string | null {
  if (!MODERN_COLOR_RE.test(val)) return val;

  if (name.includes('shadow')) return 'none';
  if (name === 'background-image' || name === '-webkit-background-image') return 'none';
  if (name === 'filter' || name === 'backdrop-filter' || name === '-webkit-backdrop-filter') return 'none';
  if (name.includes('color') || name.endsWith('-color')) return canonicalizeColor(val, doc);
  if (name === 'background' || name === 'background-color') return canonicalizeColor(val, doc);

  /* Drop declarations we cannot safely translate — avoids html2canvas parsing lab() */
  return null;
}

function stripModernColorsFromInlineStyles(root: HTMLElement): void {
  const all = [root, ...Array.from(root.querySelectorAll<HTMLElement>('*'))];
  for (const el of all) {
    const st = el.style;
    const toRemove: string[] = [];
    for (let i = 0; i < st.length; i++) {
      const name = st.item(i);
      if (!name) continue;
      const val = st.getPropertyValue(name);
      if (MODERN_COLOR_RE.test(val)) toRemove.push(name);
    }
    for (const name of toRemove) {
      st.removeProperty(name);
    }
  }
}

export function preparePdfCloneForHtml2Canvas(clonedDoc: Document, cloneRoot: HTMLElement): void {
  const win = clonedDoc.defaultView;
  if (!win) return;

  /* Force iframe root backgrounds — html2canvas always parseColor() these (see html2canvas.js ~7807). */
  const de = clonedDoc.documentElement;
  de.style.setProperty('background-color', '#ffffff', 'important');
  de.style.setProperty('color', '#171717', 'important');
  if (clonedDoc.body) {
    clonedDoc.body.style.setProperty('background-color', '#ffffff', 'important');
    clonedDoc.body.style.setProperty('color', '#171717', 'important');
  }

  const nodes: HTMLElement[] = [cloneRoot, ...Array.from(cloneRoot.querySelectorAll<HTMLElement>('*'))];
  const snapshots = new Map<HTMLElement, Array<[string, string]>>();

  for (const el of nodes) {
    const cs = win.getComputedStyle(el);
    const pairs: Array<[string, string]> = [];
    for (let i = 0; i < cs.length; i++) {
      const name = cs.item(i) ?? (cs as unknown as { [k: number]: string })[i];
      if (!name) continue;
      let val = cs.getPropertyValue(name);
      if (!val) continue;

      const safe = sanitizeCSSValue(name, val, clonedDoc);
      if (safe === null) continue;
      pairs.push([name, safe]);
    }
    snapshots.set(el, pairs);
  }

  clonedDoc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
    link.parentNode?.removeChild(link);
  });
  clonedDoc.querySelectorAll('style').forEach((style) => {
    style.parentNode?.removeChild(style);
  });

  clearAdoptedStyleSheets(clonedDoc);
  clearAdoptedStyleSheets(de);
  if (clonedDoc.body) clearAdoptedStyleSheets(clonedDoc.body);

  for (const el of nodes) {
    const pairs = snapshots.get(el);
    if (!pairs) continue;
    for (const [name, val] of pairs) {
      try {
        el.style.setProperty(name, val, 'important');
      } catch {
        /* invalid for inline style in this engine */
      }
    }
  }

  stripModernColorsFromInlineStyles(cloneRoot);
}
