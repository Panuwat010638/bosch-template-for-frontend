export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  categoryId: string
  category: string
  images: string[]
  createdAt: string
}

export interface ProductCategory {
  id: string
  name: string
}
