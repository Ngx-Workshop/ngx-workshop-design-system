import { test, expect } from '@playwright/test';
import { COMPONENT_SETS } from '../projects/storybook/src/learning/component-sets';

const preview = '/iframe.html?viewMode=story&id=foundations-workshop-ui--';

test('Figma component coverage resolves to built stories', async ({ request }) => {
  const { entries } = await (await request.get('/index.json')).json();
  expect(new Set(COMPONENT_SETS.map((set) => set.node)).size).toBe(50);
  for (const set of COMPONENT_SETS) expect(entries[set.storyId]?.type, set.name).toBe('story');
  expect(entries['foundations-workshop-ui--component-sets'].type).toBe('story');
});

for (const [palette, face, action] of [
  ['academy-light', 'DM Serif Display', 'rgb(34, 73, 202)'],
  ['academy-dark', 'DM Serif Display', 'rgb(163, 195, 255)'],
  ['rewind-light', 'Archivo Black', 'rgb(255, 105, 174)'],
  ['rewind-dark', 'Archivo Black', 'rgb(255, 119, 184)'],
]) {
  test(palette + ' uses the Figma type, action and responsive layout', async ({ page }) => {
    await page.goto(preview + palette);
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(7);
    await expect(page.locator('html')).toHaveAttribute('data-ngx-theme', palette);
    await expect(page.locator('main > header h1')).toHaveCSS('font-family', new RegExp(face));
    await expect(page.getByRole('button', { name: 'Save changes' })).toHaveCSS(
      'background-color',
      action,
    );
    await expect(page.getByRole('button', { name: 'Run tests' })).toHaveAttribute(
      'data-ngx-shape',
      'chevron',
    );
    await expect(page.getByRole('button', { name: 'Run tests' })).toHaveCSS(
      'background-color',
      action,
    );
    await expect(page.getByRole('group', { name: 'Status: All tests passed' })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}
test('edit, validate, revert and save a workshop locally', async ({ page }) => {
  await page.goto(preview + 'academy-light');
  const title = page.getByRole('textbox', { name: 'Workshop title' });
  const save = page.getByRole('button', { name: 'Save changes' });
  await title.fill('   ');
  await title.press('Tab');
  await expect(save).toBeDisabled();
  await expect(page.getByText('Enter a workshop title.')).toBeVisible();
  await page.locator('.actions').getByText('Cancel').click();
  await expect(title).toHaveValue('Angular basics');
  await title.fill('Angular forms');
  await expect(page.getByText('Unsaved changes')).toBeVisible();
  await page.getByRole('button', { name: 'Preview' }).click();
  await expect(page.getByRole('heading', { name: 'Angular forms' })).toBeVisible();
  await page.getByRole('button', { name: 'Edit' }).click();
  await save.click();
  await expect(page.locator('ngx-action-bar')).toContainText('Changes saved');
});

test('lesson filters, sorting, pagination and local feedback', async ({ page }) => {
  await page.goto(preview + 'rewind-dark');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await page.getByRole('option', { name: 'Completed' }).click();
  await expect(page.getByText('No completed workshops yet.')).toBeVisible();
  await click('Show all workshops');
  await click('Continue');
  await click('Continue');
  await expect(page.getByText('6 of 6 lessons complete')).toBeVisible();
  await page.getByRole('option', { name: 'In progress' }).click();
  await expect(page.getByText('No workshops in progress.')).toBeVisible();
  await click('Next page');
  await expect(page.getByRole('table')).toContainText('RxJS operators');
  await click('Lessons');
  await expect(page.getByRole('row').nth(1).getByRole('cell').nth(1)).toHaveText('4');
  await click('Run tests');
  await expect(page.getByText('100%', { exact: true })).toBeVisible();
  await click('Submit');
  await expect(page.getByText('5 of 5 correct')).toBeVisible();
  await click('Retry');
  await expect(page.getByText('Show save error')).toBeVisible();
});

test('text link supports keyboard focus and disabled anchors have no destination', async ({
  page,
}) => {
  await page.goto('/iframe.html?id=components-text-link--default');
  const link = page.getByRole('link', { name: 'View workshop' });
  await link.waitFor();
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  await page.goto('/iframe.html?id=components-text-link--disabled');
  await expect(link).toHaveAttribute('aria-disabled', 'true');
  await expect(link).not.toHaveAttribute('href', /.*/);
});
