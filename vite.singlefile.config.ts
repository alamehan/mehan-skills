import fs from 'node:fs';
import path from 'node:path';
import {defineConfig, type Plugin} from 'vite';
import react from '@vitejs/plugin-react';
import {viteSingleFile} from 'vite-plugin-singlefile';
import {mehanSkillsPlugin, porcelainFontsOnlyPlugin} from './vite-skills-plugin.ts';

function copyRootSkillsHtml(): Plugin {
  const rootDir = path.resolve(import.meta.dirname);
  return {
    name: 'copy-root-skills-html',
    closeBundle() {
      const distSingleDir = path.join(rootDir, 'dist-single');
      const built = path.join(distSingleDir, 'index.html');
      const rootDest = path.join(rootDir, 'SKILLS.html');
      if (fs.existsSync(built)) {
        fs.copyFileSync(built, rootDest);
        fs.rmSync(distSingleDir, {recursive: true, force: true});
        console.log(`Emitted root offline launcher: SKILLS.html (${(fs.statSync(rootDest).size / 1024).toFixed(1)} KB)`);
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [porcelainFontsOnlyPlugin(), react(), mehanSkillsPlugin(), viteSingleFile(), copyRootSkillsHtml()],
  css: {
    transformer: 'postcss',
  },
  build: {
    target: 'es2022',
    cssMinify: 'esbuild',
    outDir: 'dist-single',
    assetsInlineLimit: 100_000_000,
    emptyOutDir: true,
  },
});
