import { axiosInstance } from '@/lib/axios'
import { Product, PaginatedResponse, PaginationParams } from '@/types'

export const productService = {
  /**
   * Get all products with optional pagination and filtering
   */
  getAll: async (params?: PaginationParams): Promise<PaginatedResponse<Product>> => {
    return axiosInstance.get('/products', { params })
  },

  /**
   * Get single product by ID
   */
  getById: async (id: string): Promise<{ success: boolean; data: Product }> => {
    return axiosInstance.get(`/products/${id}`)
  },
}
