import { expect, test } from '@playwright/test';
import { noOops, openFresh, tap } from './helpers';

test('a warm-up runs from start to summary', async ({ page }) => {
  const errs = await openFresh(page);
  await tap(page, '#navWarm');
  await tap(page, '#startwarm');
  for (let i = 0; i < 6 && (await page.locator('[data-verd]').count()); i++) {
    await expect(page.locator('.fbwrap svg[aria-label="tab"]')).toBeVisible();
    await tap(page, '[data-verd="clean"]');
  }
  await expect(page.getByRole('heading', { name: 'Warm-up done' })).toBeVisible();
  await tap(page, '#navStats');
  await expect(page.locator('.tline i').first()).toBeVisible();
  await noOops(page);
  expect(errs).toEqual([]);
});

test('the metronome and the internal clock start and stop', async ({ page }) => {
  const errs = await openFresh(page);
  await tap(page, '#navWarm');
  await tap(page, '[data-go="met"]');
  await tap(page, '#mettoggle');
  await page.waitForTimeout(700);
  await expect(page.locator('#metchip')).toBeVisible();
  await tap(page, '#metchip');
  await expect(page.locator('#metchip')).toHaveCount(0);
  await tap(page, '#navWarm');
  await tap(page, '[data-go="drop"]');
  await tap(page, '#dropgo');
  await expect(page.locator('#dropstate')).toBeVisible();
  await tap(page, '#dropstop');
  await noOops(page);
  expect(errs).toEqual([]);
});

test('progress survives a reload', async ({ page }) => {
  await openFresh(page);
  await tap(page, '[data-open="neck"]');
  await tap(page, '[data-drill="fb2en"]');
  await page.waitForTimeout(400); // a new question ignores taps for its first 320 ms
  await tap(page, '.key');
  await expect(page.locator('.verdict')).toBeVisible();
  await page.waitForTimeout(300);
  await tap(page, '#backfam');
  await page.reload();
  await page.waitForSelector('#app header');
  await expect(page.locator('.statrow .v').first()).toHaveText('1');
});
