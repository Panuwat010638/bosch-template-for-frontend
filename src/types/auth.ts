export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'user' | 'admin'
}

export interface UserWithPassword extends User {
  password: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}
