// Replaceable-image manifest.
// Scans public/images and writes src/data/image-manifest.js, a map of the images that actually exist.
// Image slots (src/data/image-slots.js) only request a file listed there, so a missing image shows its
// fallback/placeholder with no request, no 404 and no broken-image icon.
// Files at an image-slot path (src/data/image-slots.js) whose content does not match their extension (e.g. a
// PNG saved as .webp) are re-encoded to the format their name promises, so every server sends a matching
// Content-Type; the untouched original is kept in .image-originals/ (outside public/, never deployed).
// Nothing else is ever modified (the approved homepage carousel and old stock files are left as they are).
// Runs automatically: Vite regenerates it on dev start, whenever a file is added/replaced/removed (then
// reloads the page), and at the start of every build. Manual run: npm run images:scan
import fs from 'node:fs';
import path from 'node:path';

export const REPLACEABLE_DIRS = ['public/images'];
const EXT = ['.webp', '.avif', '.jpg', '.jpeg', '.png']; // first match wins when several exist
const OUT = 'src/data/image-manifest.js';
const ORIGINALS = '.image-originals';

// Real format from the file's first bytes. undefined = can't read it right now (e.g. locked mid-copy).
function sniff(file) {
  const b = Buffer.alloc(12);
  let fd;
  try { fd = fs.openSync(file, 'r'); fs.readSync(fd, b, 0, 12, 0); } catch { return undefined; } finally { if (fd !== undefined) fs.closeSync(fd); }
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return '.webp';
  if (b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') return '.png';
  if (b[0] === 0xff && b[1] === 0xd8) return '.jpg';
  if (b.toString('ascii', 4, 12).startsWith('ftypavi')) return '.avif';
  return null;
}
const same = (a, b) => a === b || (a === '.jpg' && b === '.jpeg') || (a === '.jpeg' && b === '.jpg');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (EXT.includes(path.extname(e.name).toLowerCase()) && !e.name.startsWith('.')) out.push(p);
  }
  return out;
}

async function slotBases(root) {
  const { pathToFileURL } = await import('node:url');
  const reg = await import(pathToFileURL(path.join(root, 'src/data/image-slots.js')).href + `?t=${Date.now()}`);
  return new Set(reg.IMAGE_SLOTS.map((s) => s.path.replace(/\.[a-z0-9]+$/i, '')));
}

// Re-encode mislabelled slot files to the format their extension promises. Returns the converted paths.
export async function fixImageFormats(root = process.cwd(), log = console) {
  const done = [];
  let sharp;
  const bases = await slotBases(root);
  for (const f of REPLACEABLE_DIRS.flatMap((d) => walk(path.join(root, d)))) {
    const ext = path.extname(f).toLowerCase();
    const rel0 = '/' + path.relative(path.join(root, 'public'), f).split(path.sep).join('/');
    if (!bases.has(rel0.slice(0, -ext.length))) continue; // only files placed at an image-slot path
    const real = sniff(f);
    if (!real || same(real, ext) || ext === '.avif') continue;
    try {
      sharp ||= (await import('sharp')).default;
      const input = fs.readFileSync(f);
      const img = sharp(input, { failOn: 'none' }).rotate();
      const out = ext === '.webp' ? await img.webp({ quality: 90, effort: 5 }).toBuffer() : ext === '.png' ? await img.png({ compressionLevel: 9 }).toBuffer() : await img.jpeg({ quality: 90, mozjpeg: true }).toBuffer();
      const rel = path.relative(path.join(root, 'public'), f);
      const keep = path.join(root, ORIGINALS, `${rel}.original${real}`);
      fs.mkdirSync(path.dirname(keep), { recursive: true });
      fs.writeFileSync(keep, input);
      fs.writeFileSync(f, out);
      done.push(rel);
      log.info?.(`[image-manifest] converted ${rel.split(path.sep).join('/')} from ${real.slice(1).toUpperCase()} to real ${ext.slice(1).toUpperCase()} (original kept in ${ORIGINALS}/)`);
    } catch (e) {
      log.warn?.(`[image-manifest] could not convert ${f}: ${e.message}`);
    }
  }
  return done;
}

// Returns true when the manifest file changed; .busy lists files that were locked/unreadable (retry later).
export function writeImageManifest(root = process.cwd(), log = console) {
  const files = {};
  const busy = [];
  const found = REPLACEABLE_DIRS.flatMap((d) => walk(path.join(root, d)));
  found.sort((a, b) => EXT.indexOf(path.extname(a).toLowerCase()) - EXT.indexOf(path.extname(b).toLowerCase()));
  for (const f of found) {
    const rel = '/' + path.relative(path.join(root, 'public'), f).split(path.sep).join('/'); // /images/…/name.webp
    const ext = path.extname(rel).toLowerCase();
    const key = rel.slice(0, -ext.length); // lookups ignore the extension
    if (files[key]) continue;
    let st;
    try { st = fs.statSync(f); } catch { busy.push(rel); continue; }
    if (!st.size) { busy.push(rel); continue; } // still being written
    const real = sniff(f);
    if (real === undefined) { busy.push(rel); continue; } // locked: picked up on the retry
    // ?v= changes whenever the file is replaced, so browsers never show a stale cached image
    files[key] = `${rel}?v=${Math.round(st.mtimeMs).toString(36)}${st.size.toString(36)}`;
  }
  const body = `// Generated by scripts/image-manifest.mjs. Do not edit: drop images into public/images/<folder>/ instead.\n// Keys are public paths without extension; values are the URL of the file that exists.\nexport const IMAGE_FILES = ${JSON.stringify(files, null, 2)};\n`;
  const out = path.join(root, OUT);
  const prev = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  const changed = prev !== body;
  if (changed) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, body);
  }
  writeImageManifest.busy = busy;
  return changed;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'))) {
  await fixImageFormats();
  writeImageManifest();
  const { writeImageDocs } = await import('./image-docs.mjs');
  await writeImageDocs();
  console.log('image manifest and docs written');
}
