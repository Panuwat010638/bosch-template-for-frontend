import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { loginSchema } from '@/schemas/auth.schema'
import { MOCK_USERS } from '@/config/mock-data'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate with Zod
    const validated = loginSchema.parse(body)
    const { email, password } = validated

    // Find user in mock data
    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
        },
        { status: 401 }
      )
    }

    // Generate mock token
    const token = `mock-jwt-token-${user.id}`

    // Return user without password
    const { password: _, ...userWithoutPassword } = user

    const response = NextResponse.json({
      success: true,
      data: {
        user: userWithoutPassword,
        token,
      },
      message: 'เข้าสู่ระบบสำเร็จ',
    })

    // Set cookie for middleware
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'ข้อมูลไม่ถูกต้อง',
          errors: error.issues,
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        message: 'เกิดข้อผิดพลาดบนเซิร์ฟเวอร์',
      },
      { status: 500 }
    )
  }
}
