// Writes IMAGE-SLOTS.md, the image-production checklist, from the slot registry (src/data/image-slots.js)
// and the files that really exist in public/images. Regenerated automatically by the Vite image plugin when
// an image is added, replaced or removed, and by `npm run images:scan`. Rendered sizes come from
// scripts/image-slot-sizes.json (`npm run images:measure`, with the dev server running).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const EXT = ['.webp', '.avif', '.jpg', '.jpeg', '.png'];

export async function writeImageDocs(root = process.cwd()) {
  const reg = await import(pathToFileURL(path.join(root, 'src/data/image-slots.js')).href + `?t=${Date.now()}`);
  const slots = reg.IMAGE_SLOTS;
  const sizesFile = path.join(root, 'scripts/image-slot-sizes.json');
  const sizes = fs.existsSync(sizesFile) ? JSON.parse(fs.readFileSync(sizesFile, 'utf8')) : {};
  const rootWin = path.resolve(root);
  const found = (s) => {
    const base = s.path.replace(/\.[a-z0-9]+$/i, '');
    for (const e of EXT) if (fs.existsSync(path.join(root, 'public', base + e))) return path.basename(base + e);
    return null;
  };
  const pages = [];
  for (const s of slots) { let g = pages.find((x) => x.name === s.page); if (!g) pages.push((g = { name: s.page, items: [] })); g.items.push(s); }
  const present = slots.filter(found).length;
  const size = (s, v) => (sizes[s.id] && sizes[s.id][v]) || 'not shown at this width';

  let md = `# Techvix Image Slots\n\nMaster image-production checklist. Generated from \`src/data/image-slots.js\` and the files in \`public/images\` (it updates itself when you add an image; edit the registry, not this file).\n\n**${slots.length} image slots · ${present} present · ${slots.length - present} missing**\n\n`;
  md += `## Homepage carousel\n\n**STATUS: COMPLETE / FROZEN. Do not modify.** Slides 01–07 and \`public/images/home-carousel/\` are not part of this system.\n\n`;
  md += `## How to add an image\n\n1. Generate the image for a slot below.\n2. Save it with the exact filename at the exact path (\`.webp\` recommended; \`.jpg\`/\`.jpeg\`/\`.png\` with the same name also work).\n3. Refresh. The photo appears and the path placeholder disappears. No code changes.\n\nAlways save into \`${rootWin}\\public\\images\\…\` and never into \`dist\` (that is build output).\n\n`;
  md += `## Summary\n\n| Page | Slots | Present | Missing |\n|---|---:|---:|---:|\n${pages.map((g) => { const p = g.items.filter(found).length; return `| ${g.name} | ${g.items.length} | ${p} | ${g.items.length - p} |`; }).join('\n')}\n| **Total** | **${slots.length}** | **${present}** | **${slots.length - present}** |\n\n`;
  for (const g of pages) {
    md += `---\n\n## ${g.name}\n\n`;
    for (const s of g.items) {
      const f = found(s);
      md += `### ${s.name}\n\n- [${f ? 'x' : ' '}] **${f ? 'PRESENT' : 'MISSING'}**${f && f !== path.basename(s.path) ? ` (as \`${f}\`)` : ''}\n\n| | |\n|---|---|\n`;
      md += `| Page | ${s.page} |\n| Section | ${s.section} |\n| Slot | \`${s.id}\` |\n| Filename | \`${path.basename(s.path)}\` |\n| File path | \`${rootWin}\\public${s.path.split('/').join('\\')}\` |\n| Browser path | \`${s.path}\` |\n`;
      md += `| Recommended source | ${s.master} |\n| Aspect ratio | ${s.aspect} |\n| Rendered desktop (1440) | ${size(s, 'desktop')} |\n| Rendered tablet (768) | ${size(s, 'tablet')} |\n| Rendered mobile (390) | ${size(s, 'mobile')} |\n`;
      md += `| Focal point | desktop \`${s.fp[0]}\` · mobile \`${s.fp[2]}\` |\n| UI over the image | ${s.overlay} |\n| Should show | ${s.subject} |\n| Visible on | ${s.show} |\n\n`;
    }
  }
  fs.writeFileSync(path.join(root, 'IMAGE-SLOTS.md'), md);
  return { total: slots.length, present };
}
