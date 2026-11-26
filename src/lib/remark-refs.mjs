// Turns "[12]" or "[12, 13]" in Markdown text into links to the global source list.
import { visit } from 'unist-util-visit';

export default function remarkRefs({ base = '' } = {}) {
  const re = /\[(\d{1,3}(?:\s*,\s*\d{1,3})*)\]/g;
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || parent.type === 'link' || !re.test(node.value)) return;
      re.lastIndex = 0;
      const out = [];
      let last = 0;
      for (const m of node.value.matchAll(re)) {
        if (m.index > last) out.push({ type: 'text', value: node.value.slice(last, m.index).replace(/\s+$/, '') });
        const links = m[1]
          .split(',')
          .map((n) => n.trim())
          .map((n) => `<a href="${base}/sources/#s${n}" data-ref="${n}" aria-label="Source ${n}">${n}</a>`)
          .join('<span class="sep">,</span>');
        out.push({ type: 'html', value: `<sup class="ref">${links}</sup>` });
        last = m.index + m[0].length;
      }
      if (last < node.value.length) out.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}
