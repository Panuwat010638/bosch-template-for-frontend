import { NextRequest, NextResponse } from 'next/server'
import { MOCK_USERS } from '@/config/mock-data'

export async function GET(request: NextRequest) {
  try {
    // Get token from header or cookie
    const authHeader = request.headers.get('Authorization')
    const token = authHeader?.replace('Bearer ', '') ||
                  request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: 'ไม่พบ token',
        },
        { status: 401 }
      )
    }

    // Extract user ID from mock token
    const userId = token.split('-').pop()
    const user = MOCK_USERS.find((u) => u.id === userId)

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'ไม่พบผู้ใช้',
        },
        { status: 401 }
      )
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      success: true,
      data: userWithoutPassword,
    })
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'เกิดข้อผิดพลาดบนเซิร์ฟเวอร์',
      },
      { status: 500 }
    )
  }
}
