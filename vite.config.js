import { testimonials } from './src/data/testimonials.js';
import { approved } from './src/lib/proof.js';
import path from 'node:path';
import { defineConfig } from 'vite';
import { writeImageManifest, fixImageFormats, REPLACEABLE_DIRS } from './scripts/image-manifest.mjs';
import { writeImageDocs } from './scripts/image-docs.mjs';

// Keeps the replaceable-image system in step with public/images: mislabelled files are converted,
// src/data/image-manifest.js is rewritten, IMAGE-SLOT-INVENTORY.md / IMAGE-TODO.md are regenerated.
// Runs at dev start, at build start, and whenever an image is added, replaced or removed (then reloads).
function imageManifest() {
  const dirs = REPLACEABLE_DIRS.map((d) => path.resolve(d));
  const inDirs = (f) => dirs.some((d) => path.resolve(f).startsWith(d + path.sep));
  const refresh = async () => {
    await fixImageFormats();
    const changed = writeImageManifest();
    await writeImageDocs().catch(() => {});
    return changed;
  };
  return {
    name: 'techvix-image-manifest',
    async buildStart() { await refresh(); },
    async configureServer(server) {
      await refresh();
      server.watcher.add(dirs);
      // Debounced and crash-proof: files that are still locked or half-copied are retried shortly after.
      let timer = null, tries = 0;
      const run = async () => {
        timer = null;
        try {
          if (await refresh()) server.ws.send({ type: 'full-reload' });
          const busy = writeImageManifest.busy || [];
          if (busy.length && tries++ < 20) timer = setTimeout(run, 500);
          else tries = 0;
        } catch (e) {
          server.config.logger.warn(`[image-manifest] ${e.message} (will retry)`);
          if (tries++ < 20) timer = setTimeout(run, 500);
        }
      };
      const update = (f) => { if (!inDirs(f)) return; tries = 0; clearTimeout(timer); timer = setTimeout(run, 300); };
      server.watcher.on('add', update).on('unlink', update).on('change', update);
    },
  };
}

export default defineConfig({
  appType: 'spa',
  plugins: [imageManifest(), {
    // Never bundle unconfirmed quotes, even for client-side navigation.
    name: 'approved-testimonials',
    enforce: 'pre',
    load(id) {
      if (id.endsWith('/src/data/testimonials.js')) return `export const testimonials = ${JSON.stringify(approved(testimonials))};`;
    },
  }],
  server: { port: 5173, host: true },
  preview: { port: 4173 },
  build: { target: 'es2020', cssCodeSplit: false, assetsInlineLimit: 0 },
});
