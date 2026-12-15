() => {
  const root = document.documentElement;
  const width = root.clientWidth;
  const visible = el => el.getClientRects().length && getComputedStyle(el).visibility === 'visible';
  const describe = el => el.localName + (el.id ? '#' + el.id : '') + Array.from(el.classList).slice(0,2).map(c => '.' + c).join('');
  const truncated = [];
  function select(key, selector, test) {
    const hits = [];
    for (const el of document.querySelectorAll(selector)) {
      if (!visible(el) || !test(el)) continue;
      if (hits.length === 15) { truncated.push(key); break; }
      hits.push(describe(el));
    }
    return hits;
  }
  const buttons = 'button,[role="button"],input[type="button"],input[type="image"]';
  const refs = el => (el.getAttribute('aria-labelledby') || '').trim().split(/\s+/).filter(Boolean);
  const text = value => !!value?.trim();
  const hasAlt = el => Array.from(el.querySelectorAll('img[alt]:not([aria-hidden="true"]),svg:not([aria-hidden="true"]) title')).some(n => text(n.alt || n.textContent));
  function hasName(el) {
    if (refs(el).some(id => {
      const target = document.getElementById(id);
      return target && (text(target.textContent) || text(target.getAttribute('aria-label')) || text(target.alt) || hasAlt(target));
    })) return true;
    return text(el.getAttribute('aria-label')) || text(el.title) || text(el.innerText) || hasAlt(el) ||
      (el.localName === 'input' && (el.type === 'image' ? text(el.alt) : text(el.value)));
  }
  return {
    width, overflowPx: Math.max(0, root.scrollWidth - width),
    outside: select('outside','body *', el => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && (rect.left < -1 || rect.right > width + 1);
    }),
    wrappedAmounts: select('wrappedAmounts','td,[role="cell"],[role="gridcell"]', cell => {
      if (!/^(?:[-+]?\s*[¥￥$€£]\s*[\d,.]+|[-+]?[\d,.]+\s*元)$/.test(cell.textContent.trim())) return false;
      const range = document.createRange();
      range.selectNodeContents(cell);
      const rects = Array.from(range.getClientRects()).filter(r => r.width && r.height);
      return rects.some(r => r.top >= rects[0].bottom - 1);
    }),
    brokenImages: select('brokenImages','img', img => img.complete && !img.naturalWidth),
    brokenLabelRefs: select('brokenLabelRefs','[aria-labelledby]', el => !refs(el).length || refs(el).some(id => !document.getElementById(id))),
    checkNames: select('checkNames',buttons, el => !hasName(el)),
    truncated
  };
}
