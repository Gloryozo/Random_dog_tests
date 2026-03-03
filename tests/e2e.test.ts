import { test, expect } from '@playwright/test'

// Test 3: Positive E2E test - dog image loaded on page load
test('dog image is displayed when page is loaded', async ({ page }) => {
  const responsePromise = page.waitForResponse('**/api/dogs/random')
  await page.goto('/')
  await responsePromise

  const image = page.locator('img')
  const src = await image.getAttribute('src')

  expect(src).toBeTruthy()
  expect(src?.startsWith('https://')).toBeTruthy()
})

// Test 4: Positive E2E test - dog image loaded on button click
test('dog image is displayed when button is clicked', async ({ page }) => {
  await page.goto('/')
  // wait for initial load to complete
  await page.waitForResponse('**/api/dogs/random')

  const responsePromise = page.waitForResponse('**/api/dogs/random')
  await page.getByRole('button', { name: /get another dog/i }).click()
  await responsePromise

  const image = page.locator('img')
  const src = await image.getAttribute('src')

  expect(src).toBeTruthy()
  expect(src?.startsWith('https://')).toBeTruthy()
})

// Test 5: Negative E2E test - error displayed when API fails
test('error message is displayed when API call fails', async ({ page }) => {
  await page.route('**/api/dogs/random', (route) => route.abort())
  await page.goto('/')

  const errorElement = page.locator('text=/error/i')

  await expect(errorElement).toBeVisible()
})
