import { test, expect } from '@playwright/test'

const baseUrl = 'http://localhost:5000'

// Test 1: Positive API test - get random dog image
test('GET /api/dogs/random returns random dog image', async ({ request }) => {
  const response = await request.get(`${baseUrl}/api/dogs/random`)

  expect(response.status()).toBe(200)

  const body = await response.json()

  expect(body.success).toBe(true)
  expect(body.data).toBeDefined()
  expect(body.data.imageUrl).toBeDefined()
  expect(typeof body.data.imageUrl).toBe('string')
})

// Test 2: Negative API test - invalid route
test('GET /api/dogs/invalid returns 404 with error message', async ({ request }) => {
  const response = await request.get(`${baseUrl}/api/dogs/invalid`)

  expect(response.status()).toBe(404)

  const body = await response.json()

  expect(body.success).toBe(false)
  expect(body.error).toBe('Route not found')
})
