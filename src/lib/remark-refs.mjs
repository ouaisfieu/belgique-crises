// Turns "[12]" / "[12, 13]" into links to the numbered source list,
// and "[@key]" / "[@key, p. 12; @other]" into author-date citations linked to the bibliography.
import { visit } from 'unist-util-visit';
import { readFileSync } from 'node:fs';

const biblio = JSON.parse(readFileSync(new URL('../data/bibliographie.json', import.meta.url), 'utf8'));
const byId = new Map(biblio.map((b) => [b.id, b]));

export function shortAuthors(b) {
  const fam = b.auteurs.map((a) => a.split(',')[0].trim());
  if (fam.length === 1) return fam[0];
  if (fam.length === 2) return `${fam[0]} et ${fam[1]}`;
  return `${fam[0]} et al.`;
}

export default function remarkRefs({ base = '' } = {}) {
  const re = /\[(\d{1,3}(?:\s*,\s*\d{1,3})*)\]|\[(@[^\]]+)\]/g;
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || parent.type === 'link') return;
      re.lastIndex = 0;
      if (!re.test(node.value)) return;
      re.lastIndex = 0;
      const out = [];
      let last = 0;
      for (const m of node.value.matchAll(re)) {
        let before = node.value.slice(last, m.index);
        if (m[1]) {
          before = before.replace(/\s+$/, '');
          if (before) out.push({ type: 'text', value: before });
          const links = m[1]
            .split(',')
            .map((n) => n.trim())
            .map((n) => `<a href="${base}/sources/#s${n}" data-ref="${n}" aria-label="Source ${n}">${n}</a>`)
            .join('<span class="sep">,</span>');
          out.push({ type: 'html', value: `<sup class="ref">${links}</sup>` });
        } else {
          if (before) out.push({ type: 'text', value: before });
          const parts = m[2].split(';').map((s) => s.trim().replace(/^@/, ''));
          const html = parts
            .map((part) => {
              const [key, ...loc] = part.split(',');
              const b = byId.get(key.trim());
              if (!b) throw new Error(`Référence bibliographique inconnue : ${key}`);
              const where = loc.length ? `, ${loc.join(',').trim()}` : '';
              return `<a href="${base}/bibliographie/#${b.id}" data-bib="${b.id}">${shortAuthors(b)}, ${b.annee}${where}</a>`;
            })
            .join(' ; ');
          out.push({ type: 'html', value: `<span class="cite">(${html})</span>` });
        }
        last = m.index + m[0].length;
      }
      if (last < node.value.length) out.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}
