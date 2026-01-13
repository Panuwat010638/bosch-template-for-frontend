/**
 * Products API Tests
 * ทดสอบ API /api/products
 */

import { MockNextRequest, MockNextResponse } from '../helpers/next-mock'

// Mock NextResponse.json before importing the route
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, init) => new MockNextResponse(data, init)),
  },
  NextRequest: jest.fn(),
}))

// Import route after mocking
import { GET } from '../../app/api/products/route'

describe('Products API - /api/products', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET - Fetch Products Success', () => {
    it('should return 200 and list of products', async () => {
      // Arrange
      const request = new MockNextRequest('http://localhost:3000/api/products')

      // Act
      const response = await GET(request as any)
      const data = (await response.json()) as any

      // Assert
      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.data).toBeDefined()
      expect(Array.isArray(data.data)).toBe(true)
      expect(data.data.length).toBeGreaterThan(0)
    })

    it('should return products with required fields', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)

      // Check first product has all required fields
      const product = data.data[0]
      expect(product).toHaveProperty('id')
      expect(product).toHaveProperty('name')
      expect(product).toHaveProperty('description')
      expect(product).toHaveProperty('price')
      expect(product).toHaveProperty('stock')
      expect(product).toHaveProperty('category')
      expect(product).toHaveProperty('images')
      expect(product).toHaveProperty('createdAt')
    })

    it('should return products with valid data types', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      const product = data.data[0]
      expect(typeof product.id).toBe('string')
      expect(typeof product.name).toBe('string')
      expect(typeof product.description).toBe('string')
      expect(typeof product.price).toBe('number')
      expect(typeof product.stock).toBe('number')
      expect(typeof product.category).toBe('string')
      expect(Array.isArray(product.images)).toBe(true)
    })

    it('should return products with positive price', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      data.data.forEach((product: { price: number }) => {
        expect(product.price).toBeGreaterThan(0)
      })
    })

    it('should return products with non-negative stock', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      data.data.forEach((product: { stock: number }) => {
        expect(product.stock).toBeGreaterThanOrEqual(0)
      })
    })
  })

  describe('GET - Pagination', () => {
    it('should return pagination info', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.pagination).toBeDefined()
      expect(data.pagination).toHaveProperty('page')
      expect(data.pagination).toHaveProperty('limit')
      expect(data.pagination).toHaveProperty('total')
      expect(data.pagination).toHaveProperty('totalPages')
    })

    it('should default to page 1 and limit 12', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(data.pagination.page).toBe(1)
      expect(data.pagination.limit).toBe(12)
    })

    it('should respect custom page parameter', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products?page=2')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.pagination.page).toBe(2)
    })

    it('should respect custom limit parameter', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products?limit=5')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.pagination.limit).toBe(5)
      expect(data.data.length).toBeLessThanOrEqual(5)
    })
  })

  describe('GET - Category Filter', () => {
    it('should filter products by category', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products?category=iphone')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      data.data.forEach((product: { categoryId: string }) => {
        expect(product.categoryId).toBe('iphone')
      })
    })

    it('should return empty array for non-existent category', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products?category=nonexistent')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.data).toEqual([])
      expect(data.pagination.total).toBe(0)
    })
  })

  describe('GET - Data Integrity', () => {
    it('should return all 6 iPhone products', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products?limit=20')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.pagination.total).toBe(6)
    })

    it('should contain iPhone 15 series products', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      const productNames = data.data.map((p: { name: string }) => p.name)
      expect(productNames).toContain('Apple iPhone 15')
      expect(productNames).toContain('Apple iPhone 15 Pro')
      expect(productNames).toContain('Apple iPhone 15 Pro Max')
    })

    it('should contain iPhone 17 series products', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/products')
      const response = await GET(request as any)
      const data = (await response.json()) as any

      const productNames = data.data.map((p: { name: string }) => p.name)
      expect(productNames).toContain('Apple iPhone 17')
      expect(productNames).toContain('Apple iPhone 17 Pro')
      expect(productNames).toContain('Apple iPhone 17 Pro Max')
    })
  })
})
