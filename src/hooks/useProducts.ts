'use client'

import { useState, useEffect, useCallback } from 'react'
import { Product, PaginationParams, Pagination } from '@/types'
import { productService } from '@/services'

interface UseProductsResult {
  products: Product[]
  pagination: Pagination | null
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useProducts(params?: PaginationParams): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await productService.getAll(params)
      setProducts(response.data)
      setPagination(response.pagination)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการโหลดสินค้า')
    } finally {
      setIsLoading(false)
    }
  }, [params?.page, params?.limit, params?.category])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return { products, pagination, isLoading, error, refetch: fetchProducts }
}
