import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest'
import { getRandomDogImage } from '../services/dogService'

describe('DogService.getRandomDogImage', () => {
  
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  test('should return a dog image when API call is successful', async () => {
    // Mock the dog API response
    const mockApiResponse = {
      message: 'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg',
      status: 'success'
    }

    // Mock fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockApiResponse
    })

    // Call the service
    const result = await getRandomDogImage()

    // Verify the result
    expect(result).toEqual({
      imageUrl: 'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg',
      status: 'success'
    })
    expect(global.fetch).toHaveBeenCalledTimes(1)
  })
})
