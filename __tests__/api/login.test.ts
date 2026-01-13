/**
 * Login API Tests
 * ทดสอบ API /api/auth/login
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
import { POST } from '../../app/api/auth/login/route'

describe('Login API - /api/auth/login', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST - Login Success', () => {
    it('should return 200 and user data for admin@test.com', async () => {
      // Arrange
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'admin@test.com', password: '123456' },
      })

      // Act
      const response = await POST(request as any)
      const data = (await response.json()) as any

      // Assert
      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.data.user.email).toBe('admin@test.com')
      expect(data.data.user.role).toBe('admin')
      expect(data.data.token).toBeDefined()
      expect(data.message).toBe('เข้าสู่ระบบสำเร็จ')
    })

    it('should return 200 and user data for user@test.com', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'user@test.com', password: '123456' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.data.user.email).toBe('user@test.com')
      expect(data.data.user.role).toBe('user')
    })

    it('should return 200 and user data for demo@test.com', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'demo@test.com', password: '123456' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.data.user.email).toBe('demo@test.com')
      expect(data.data.user.name).toBe('Demo User')
    })

    it('should not return password in response', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'admin@test.com', password: '123456' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(data.data.user.password).toBeUndefined()
    })
  })

  describe('POST - Login Failed (Wrong Credentials)', () => {
    it('should return 401 when email is wrong', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'wrong@test.com', password: '123456' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(401)
      expect(data.success).toBe(false)
      expect(data.message).toBe('อีเมลหรือรหัสผ่านไม่ถูกต้อง')
    })

    it('should return 401 when password is wrong', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'admin@test.com', password: 'wrongpassword' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(401)
      expect(data.success).toBe(false)
      expect(data.message).toBe('อีเมลหรือรหัสผ่านไม่ถูกต้อง')
    })

    it('should return 401 when both email and password are wrong', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'wrong@wrong.com', password: 'wrongpassword' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(401)
      expect(data.success).toBe(false)
    })
  })

  describe('POST - Login Failed (Validation Error)', () => {
    it('should return 400 when email format is invalid', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'invalid-email', password: '123456' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.message).toBe('ข้อมูลไม่ถูกต้อง')
      expect(data.errors).toBeDefined()
    })

    it('should return 400 when password is too short (< 6 chars)', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'admin@test.com', password: '12345' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.message).toBe('ข้อมูลไม่ถูกต้อง')
    })

    it('should return 400 when email is empty', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: '', password: '123456' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    it('should return 400 when password is empty', async () => {
      const request = new MockNextRequest('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: { email: 'admin@test.com', password: '' },
      })

      const response = await POST(request as any)
      const data = (await response.json()) as any

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })
  })
})
