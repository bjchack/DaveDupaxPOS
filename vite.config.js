import { defineConfig } from 'vite';
import { resolve } from 'path';
import {
  existsSync,
  readFileSync,
  writeFileSync,
  renameSync, readdirSync
} from 'fs';

function renameProductionPages() {
  const pages = {
    'menu.html': 'p01.html',
    'register.html': 'p02.html',
    'sales.html': 'p03.html',
    'inventory.html': 'p04.html',
    'barcode.html': 'p05.html',
    'about.html': 'p06.html',
    'license.html': 'p07.html'
  };

  return {
    name: 'rename-production-html-pages',
    apply: 'build',

    writeBundle(outputOptions) {
      const outDir = resolve(
        __dirname,
        outputOptions.dir || 'dist'
      );

      // Update references inside every generated HTML page.
      for (const file of ['index.html', ...Object.keys(pages)]) {
        const filePath = resolve(outDir, file);

        if (!existsSync(filePath)) continue;

        let html = readFileSync(filePath, 'utf8');

        for (const [oldName, newName] of Object.entries(pages)) {
          html = html.split(oldName).join(newName);
        }

        writeFileSync(filePath, html, 'utf8');
      }

      // Update generated JavaScript navigation references.
      const assetsDir = resolve(outDir, 'assets');

      if (existsSync(assetsDir)) {
        for (const file of readdirSync(assetsDir)) {
          if (!file.endsWith('.js')) continue;

          const filePath = resolve(assetsDir, file);
          let js = readFileSync(filePath, 'utf8');

          for (const [oldName, newName] of Object.entries(pages)) {
            js = js.split(oldName).join(newName);
          }

          writeFileSync(filePath, js, 'utf8');
        }
      }

      // Rename the generated HTML files.
      for (const [oldName, newName] of Object.entries(pages)) {
        const oldPath = resolve(outDir, oldName);
        const newPath = resolve(outDir, newName);

        if (existsSync(oldPath)) {
          renameSync(oldPath, newPath);
        }
      }
    }
  };
}

export default defineConfig({
  base: './',

  plugins: [renameProductionPages()],

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'esbuild',
    sourcemap: false,
    cssMinify: true,

    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        menu: resolve(__dirname, 'menu.html'),
        register: resolve(__dirname, 'register.html'),
        sales: resolve(__dirname, 'sales.html'),
        inventory: resolve(__dirname, 'inventory.html'),
        about: resolve(__dirname, 'about.html'),
        barcode: resolve(__dirname, 'barcode.html'),
        license: resolve(__dirname, 'license.html')
      }
    }
  }
});
