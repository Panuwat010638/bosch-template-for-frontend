import { axiosInstance } from '@/lib/axios'
import { LoginRequest, LoginResponse, User, ApiResponse } from '@/types'

export const authService = {
  /**
   * Login user - NO validation here (validation happens in API Route)
   */
  login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    return axiosInstance.post('/auth/login', data)
  },

  /**
   * Get current user from token
   */
  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return axiosInstance.get('/auth/me')
  },

  /**
   * Logout user
   */
  logout: async (): Promise<ApiResponse<null>> => {
    return axiosInstance.post('/auth/logout')
  },
}
