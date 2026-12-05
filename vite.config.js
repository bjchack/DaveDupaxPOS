import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',

  build: {
    outDir: 'dist',
    emptyOutDir: true,

    // Production source protection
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
