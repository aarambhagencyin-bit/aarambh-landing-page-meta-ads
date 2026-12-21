import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    sourcemap: false,
    minify: 'esbuild',
    lib: {
      entry: 'src/lead-capture/main.tsx',
      formats: ['es'],
      fileName: () => 'lead-form.js',
      cssFileName: 'lead-form'
    },
    rollupOptions: {
      output: { inlineDynamicImports: true }
    }
  }
});
