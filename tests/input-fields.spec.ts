import { test, expect } from '@playwright/test';

test.beforeEach( async({page}) => {
  await page.goto('/')
})

test('update pet type', async ({page}) => {
  await expect(page.locator('.title')).toHaveText('Welcome to Petclinic')
  await page.getByRole('link', { name: 'Pet Types' }).click();
  await expect(page.getByRole('heading', { name: 'Pet Types' })).toBeVisible();
  await page.getByRole('button', {name: 'Edit'}).first().click()
  await expect(page.getByRole('heading', { name: 'Edit Pet Type' }))
  await page.locator('#name').fill('rabbit');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.locator('[id="0"]')).toHaveValue('rabbit');
  await page.locator('tr:has(input[id="0"])').getByRole('button', { name: 'Edit' }).click();
  await page.locator('#name').click();
  await page.locator('#name').fill('cat');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.locator('[id="0"]')).toHaveValue('cat');

});