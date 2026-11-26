// Shows the title and type of a numbered source, or the summary of a scholarly work,
// when a citation is hovered or focused. Data are loaded once, lazily.
type Data = { s: Record<string, { t: string; u?: string; y: string }>; b: Record<string, { t: string; a: string; y: string; n: string }> };

export function initPreviews() {
  const pop = document.querySelector<HTMLDivElement>('.pop');
  if (!pop || !document.querySelector('[data-ref],[data-bib]')) return;
  const base = (document.querySelector('link[rel=icon]') as HTMLLinkElement)?.getAttribute('href')?.replace(/favicon\.svg$/, '') ?? '/';
  let data: Data | null = null;
  let loading: Promise<Data> | null = null;
  const load = () => (loading ??= fetch(base + 'sources.json').then((r) => r.json()).then((d) => (data = d)));

  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

  async function show(a: HTMLElement) {
    const d = data ?? (await load());
    let html = '';
    if (a.dataset.ref) {
      const s = d.s[a.dataset.ref];
      if (!s) return;
      html = `<b>Source ${a.dataset.ref} · ${esc(s.y)}</b>${esc(s.t)}`;
    } else if (a.dataset.bib) {
      const b = d.b[a.dataset.bib];
      if (!b) return;
      html = `<b>${esc(b.a)} (${b.y})</b><em>${esc(b.t)}</em><br><span style="opacity:.85">${esc(b.n)}</span>`;
    }
    pop!.innerHTML = html;
    pop!.hidden = false;
    const r = a.getBoundingClientRect();
    const w = Math.min(352, window.innerWidth - 24);
    pop!.style.width = w + 'px';
    const left = Math.max(12, Math.min(window.scrollX + r.left - w / 2 + r.width / 2, window.scrollX + window.innerWidth - w - 12));
    pop!.style.left = left + 'px';
    pop!.style.top = window.scrollY + r.bottom + 8 + 'px';
  }
  const hide = () => (pop!.hidden = true);
  document.querySelectorAll<HTMLElement>('[data-ref],[data-bib]').forEach((a) => {
    a.addEventListener('mouseenter', () => show(a));
    a.addEventListener('focus', () => show(a));
    a.addEventListener('mouseleave', hide);
    a.addEventListener('blur', hide);
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && hide());
}
