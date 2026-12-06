import fs from 'node:fs';
import path from 'node:path';
import {defineConfig, type Plugin} from 'vite';
import react from '@vitejs/plugin-react';
import {listCanonicalSkillSlugs, mehanSkillsPlugin, porcelainFontsOnlyPlugin} from './vite-skills-plugin.ts';

function stageStaticPagesFiles(): Plugin {
  const rootDir = path.resolve(import.meta.dirname);
  return {
    name: 'stage-static-pages-files',
    closeBundle() {
      const distDir = path.join(rootDir, 'dist');
      if (!fs.existsSync(distDir)) return;

      // 1. Prevent Jekyll processing on GitHub Pages
      fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

      // 2. Copy Open Graph social preview card to dist/assets/og-cover.png
      const ogSrc = path.join(rootDir, 'assets', 'og-cover.png');
      if (fs.existsSync(ogSrc)) {
        const ogDestDir = path.join(distDir, 'assets');
        fs.mkdirSync(ogDestDir, {recursive: true});
        fs.copyFileSync(ogSrc, path.join(ogDestDir, 'og-cover.png'));
      }

      // 3. Copy ONLY canonical Git-tracked skills/<slug>/SKILL.md files into dist/skills/
      const skillsSrc = path.join(rootDir, 'skills');
      const skillsDestRoot = path.join(distDir, 'skills');
      fs.rmSync(skillsDestRoot, {recursive: true, force: true});
      if (fs.existsSync(skillsSrc)) {
        for (const slug of listCanonicalSkillSlugs(rootDir)) {
          const mdSrc = path.join(skillsSrc, slug, 'SKILL.md');
          if (!fs.existsSync(mdSrc)) continue;
          const mdDestDir = path.join(skillsDestRoot, slug);
          fs.mkdirSync(mdDestDir, {recursive: true});
          fs.copyFileSync(mdSrc, path.join(mdDestDir, 'SKILL.md'));
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [porcelainFontsOnlyPlugin(), react(), mehanSkillsPlugin(), stageStaticPagesFiles()],
  css: {
    transformer: 'postcss',
  },
  build: {
    target: 'es2022',
    cssMinify: 'esbuild',
  },
});
