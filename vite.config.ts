import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const isNativeBuild = process.env.NATIVE_BUILD === 'true';

  return {
    base: '/Mission-Mussoorie/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into build output so root-relative URLs still resolve.
      // When NATIVE_BUILD=true, also copies ONLY active UI & study assets from public/
      // (skipping ~218 MB of unreferenced workspace uploads).
      {
        name: 'copy-unbundled-and-native-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const outDirName = isNativeBuild ? 'dist-native' : 'dist';
          const distDir = path.resolve(__dirname, outDirName);
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          if (isNativeBuild && fs.existsSync(distDir)) {
            const activePublicFiles = [
              'assets/aistudio/pwa-512x512_dc81b359.png',
              'UPSC_CSE_Prelims_Master_Themes_With_Atlas_Topics.pdf',
            ];
            for (const rel of activePublicFiles) {
              const from = path.resolve(__dirname, 'public', rel);
              const to = path.resolve(distDir, rel);
              if (fs.existsSync(from)) {
                fs.mkdirSync(path.dirname(to), {recursive: true});
                fs.copyFileSync(from, to);
              }
            }
            const csatFrom = path.resolve(__dirname, 'public/assets/csat');
            const csatTo = path.resolve(distDir, 'assets/csat');
            if (fs.existsSync(csatFrom)) {
              fs.cpSync(csatFrom, csatTo, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    build: {
      copyPublicDir: !isNativeBuild,
      chunkSizeWarningLimit: 3500,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules')) {
              if (id.includes('firebase')) return 'vendor-firebase';
              if (id.includes('jspdf') || id.includes('html2canvas')) return 'vendor-pdf';
              if (id.includes('d3-geo') || id.includes('topojson-client') || id.includes('world-atlas') || id.includes('@svg-maps')) {
                return 'vendor-maps';
              }
              if (id.includes('motion')) return 'vendor-motion';
              if (id.includes('lucide-react')) return 'vendor-icons';
              if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
            }
            if (id.includes('/src/atlas/data/ancientHistory/')) return 'atlas-ancient';
            if (id.includes('/src/atlas/data/medievalHistory/')) return 'atlas-medieval';
            if (id.includes('/src/atlas/data/modernHistory/')) return 'atlas-modern';
            if (id.includes('/src/atlas/data/artCulture/')) return 'atlas-art-culture';
            if (id.includes('/src/data/')) return 'pyq-bank';
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
