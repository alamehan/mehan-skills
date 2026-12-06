import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import {expect, test, type Page} from '@playwright/test';

import {CURATED_SKILL_META} from '../../src/data/skillShowcaseMeta.ts';
const repoRoot = path.resolve(import.meta.dirname, '../..');
const skillsHtmlPath = path.join(repoRoot, 'SKILLS.html');
const skillsFileUrl = pathToFileURL(skillsHtmlPath).href;
const shotDir = process.env.MEHAN_SHOT_DIR ?? path.join(os.tmpdir(), 'mehan-skills-shots');

async function assertNoOverflow(page: Page, label: string) {
  const dims = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    bodyScrollW: document.body.scrollWidth,
    innerW: window.innerWidth,
  }));
  expect(
    dims.scrollW,
    `Document horizontal overflow on ${label}: ${JSON.stringify(dims)}`,
  ).toBeLessThanOrEqual(dims.innerW);
  expect(
    dims.bodyScrollW,
    `Body horizontal overflow on ${label}: ${JSON.stringify(dims)}`,
  ).toBeLessThanOrEqual(dims.innerW);
}

async function assertZeroHoverShift(page: Page, selector: string, label: string) {
  const loc = page.locator(selector).first();
  await loc.evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}));
  await page.waitForTimeout(80);
  const before = await loc.evaluate(el => {
    const r = el.getBoundingClientRect();
    return {x: r.left + window.scrollX, y: r.top + window.scrollY};
  });
  await loc.hover();
  await page.waitForTimeout(160);
  const after = await loc.evaluate(el => {
    const r = el.getBoundingClientRect();
    return {x: r.left + window.scrollX, y: r.top + window.scrollY};
  });
  expect(Math.abs(after.x - before.x), `Hover X shift on ${label}`).toBeLessThanOrEqual(0.05);
  expect(Math.abs(after.y - before.y), `Hover Y shift on ${label}`).toBeLessThanOrEqual(0.05);
}

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

async function assertCleanAxe(page: Page, contextLabel: string): Promise<void> {
  const res = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
  expect(res.violations, `WCAG 2.2 AA violations on ${contextLabel}`).toEqual([]);
}

test.describe('SKILLS.html — Official Mehan Design System Vault, Multi-Skill Simulator & WCAG 2.2 AA', () => {
  test('passes Desktop 1366x900 & Mobile 375x812 across Light/Dark, ID/EN, 4 tabs, deep-links, Focus Stage & axe-core', async ({
    page,
    browserName,
  }) => {
    fs.mkdirSync(shotDir, {recursive: true});
    const errors: string[] = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.setViewportSize({width: 1366, height: 900});
    await page.goto(skillsFileUrl, {waitUntil: 'load'});

    // 1. Verify bundled WOFF2 fonts loaded offline
    await expect(page.getByText('Mehan Skills', {exact: true})).toBeVisible();
    const fontsReady = await page.evaluate(async () => {
      await document.fonts.ready;
      return {
        bricolage: document.fonts.check('700 18px "Bricolage Grotesque"'),
        figtree: document.fonts.check('400 14px "Figtree"'),
      };
    });
    expect(fontsReady.bricolage).toBe(true);
    expect(fontsReady.figtree).toBe(true);

    await assertNoOverflow(page, `${browserName} 1366x900 Light ID Overview`);
    await assertZeroHoverShift(page, '.mh-distill-jump', `${browserName} distill spine button`);
    await page.evaluate(() => window.scrollTo(0, 0));

    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-overview-id-light-1366.png'),
      });
      await assertCleanAxe(page, 'Light ID Overview');
    }

    // 1b. Verify EVERY curated skill renders translated Bahasa Indonesia copy in ID mode (zero raw English fallback)
    for (const meta of Object.values(CURATED_SKILL_META)) {
      await page.goto(`${skillsFileUrl}#skills/${meta.slug}`, {waitUntil: 'load'});
      await expect(page.getByText(meta.shortTitle.id, {exact: true})).toBeVisible();
      await expect(page.getByText(meta.summary.id, {exact: true})).toBeVisible();
      await expect(page.getByText(meta.pillarsTitle.id, {exact: true})).toBeVisible();
      if (browserName === 'chromium' && meta.slug === 'alamehan-explainer') {
        await page.screenshot({
          path: path.join(shotDir, 'skills-studio-explainer-id-light-1366.png'),
        });
        await assertCleanAxe(page, 'Light ID Skills Explorer (alamehan-explainer)');
      }
    }
    await page.goto(`${skillsFileUrl}#overview`, {waitUntil: 'load'});

    // 2. Switch to English + Dark mode and verify WCAG 2.2 AA
    await page.getByText('EN', {exact: true}).click();
    await page.getByRole('button', {name: 'Dark mode'}).click();
    await page.waitForTimeout(150);
    await assertNoOverflow(page, `${browserName} 1366x900 Dark EN Overview`);

    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-overview-en-dark-1366.png'),
      });
      await assertCleanAxe(page, 'Dark EN Overview');
    }

    // 2b. Verify About & Guide StudioInfoDialog + Escape dismissal
    await page.getByRole('button', {name: 'About & Guide'}).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.waitForTimeout(260);
    await page.getByRole('tab', {name: 'Lineage & Proof'}).click();
    await assertNoOverflow(page, `${browserName} 1366x900 Dark EN Info Dialog`);
    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-info-dialog-en-dark-1366.png'),
      });
      await assertCleanAxe(page, 'Dark EN StudioInfoDialog');
    }
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // 3. Test hash deep-link straight to #simulator/alamehan-repo-tidy + Focus Stage Dialog
    await page.goto(`${skillsFileUrl}#simulator/alamehan-repo-tidy`, {waitUntil: 'load'});
    await expect(
      page.getByText('Feel the Difference: Prompt Roulette vs. Mehan Skills'),
    ).toBeVisible();
    await expect(page.getByText('Untangle Messy Root', {exact: false})).toBeVisible();
    if (browserName === 'chromium') {
      await assertCleanAxe(page, 'Dark EN Simulator');
    }

    await page.getByRole('button', {name: 'Focus Stage'}).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.waitForTimeout(300);
    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-simulator-focus-dark-1366.png'),
      });
      await assertCleanAxe(page, 'Dark EN Simulator Focus Stage Dialog');
    }
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // 4. Test #skills/alamehan-readme Explorer + Copy toast + Download SKILL.md
    await page.goto(`${skillsFileUrl}#skills/alamehan-readme`, {waitUntil: 'load'});
    await expect(
      page.getByText('Human-First Bilingual README & 2.5D Kinetic Showcase'),
    ).toBeVisible();
    await assertZeroHoverShift(page, '.ms-rail-btn', `${browserName} skill rail item`);

    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-explorer-en-dark-1366.png'),
      });
      await assertCleanAxe(page, 'Dark EN Skills Explorer');
    }

    await page.getByRole('button', {name: 'Copy Full SKILL.md'}).click();
    await expect(
      page
        .getByRole('region', {name: 'Notifications'})
        .getByText('Copied alamehan-readme/SKILL.md', {exact: false}),
    ).toBeVisible();

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', {name: 'Download SKILL.md'}).click(),
    ]);
    expect(download.suggestedFilename()).toBe('alamehan-readme-SKILL.md');

    // Verify 1:1 honest empty search state & Clear Search recovery (Playbook 6) + axe-core
    await page.getByPlaceholder('Type keyword...').fill('zzz-no-match');
    await expect(page.getByText('No skill or section matches "zzz-no-match"')).toBeVisible();
    await expect(
      page.getByText('Human-First Bilingual README & 2.5D Kinetic Showcase'),
    ).toBeHidden();
    if (browserName === 'chromium') {
      await assertCleanAxe(page, 'Dark EN Skills Explorer Empty Search');
    }
    await page.getByRole('button', {name: 'Clear Search'}).click();
    await expect(
      page.getByText('Human-First Bilingual README & 2.5D Kinetic Showcase'),
    ).toBeVisible();

    // Dismiss active toasts cleanly before mobile viewport captures
    const toastBtns = page.getByRole('region', {name: 'Notifications'}).locator('button');
    const toastCount = await toastBtns.count();
    for (let i = toastCount - 1; i >= 0; i -= 1) {
      await toastBtns.nth(i).click({force: true});
    }
    await page.waitForTimeout(250);

    // 5. Test Setup tab + Copy AI Setup Prompt + axe-core
    await page.getByRole('tab', {name: 'Setup'}).click();
    await expect(
      page.getByText('Option 1 · Let Your AI Coding Agent Install Everything'),
    ).toBeVisible();
    await assertNoOverflow(page, `${browserName} 1366x900 Dark EN Setup`);
    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-setup-en-dark-1366.png'),
      });
      await assertCleanAxe(page, 'Dark EN Setup');
    }

    // 6. Verify Mobile 375x812 containment in Dark EN & Light ID + axe-core
    await page.setViewportSize({width: 375, height: 812});
    await page.getByRole('tab', {name: 'Overview'}).click();
    await page.waitForTimeout(150);
    await assertNoOverflow(page, `${browserName} 375x812 Dark EN Overview`);

    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-mobile-375-dark-en.png'),
      });
      await assertCleanAxe(page, 'Mobile 375x812 Dark EN Overview');
    }

    await page.getByRole('button', {name: 'Light mode'}).click();
    await page.getByRole('button', {name: 'More options'}).click();
    await page.getByRole('menuitem', {name: /Bahasa Indonesia/}).click();
    await page.getByRole('tab', {name: 'Simulasi'}).click();
    await page.waitForTimeout(150);
    await assertNoOverflow(page, `${browserName} 375x812 Light ID Simulator`);

    if (browserName === 'chromium') {
      await page.screenshot({
        path: path.join(shotDir, 'skills-studio-mobile-375-light-id-simulator.png'),
      });
    }

    expect(errors).toEqual([]);
  });
});
