import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { productQuerySchema } from '@/schemas/product.schema'
import { MOCK_PRODUCTS } from '@/config/mock-data'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // Validate query params
    const query = productQuerySchema.parse({
      page: searchParams.get('page') || undefined,
      limit: searchParams.get('limit') || undefined,
      category: searchParams.get('category') || undefined,
    })

    const { page, limit, category } = query

    // Filter products by category if provided
    let filteredProducts = MOCK_PRODUCTS
    if (category) {
      filteredProducts = MOCK_PRODUCTS.filter((p) => p.categoryId === category)
    }

    // Calculate pagination
    const total = filteredProducts.length
    const totalPages = Math.ceil(total / limit)
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedProducts = filteredProducts.slice(start, end)

    return NextResponse.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Query parameters ไม่ถูกต้อง',
          errors: error.issues,
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        message: 'เกิดข้อผิดพลาด',
      },
      { status: 500 }
    )
  }
}
