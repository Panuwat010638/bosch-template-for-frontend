import { UserWithPassword } from '@/types/auth'
import { Product } from '@/types/product'
import ip15 from "../../public/Images/ip15.jpg"
import ip15pro from "../../public/Images/ip15pro.jpg"
import ip15promax from "../../public/Images/ip15promax.jpg"
import ip17 from "../../public/Images/ip17.jpg"
import ip17pro from "../../public/Images/ip17pro.jpg"
import ip17promax from "../../public/Images/ip17promax.jpg"
import user from "../../public/Images/user.png"

export const MOCK_USERS: UserWithPassword[] = [
  {
    id: '1',
    email: 'admin@test.com',
    password: '123456',
    name: 'Admin User',
    avatar: user?.src,
    role: 'admin',
  },
  {
    id: '2',
    email: 'user@test.com',
    password: '123456',
    name: 'Test User',
    avatar: user?.src,
    role: 'user',
  },
  {
    id: '3',
    email: 'demo@test.com',
    password: '123456',
    name: 'Demo User',
    avatar: user?.src,
    role: 'user',
  },
]

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Apple iPhone 15',
    description: 'iPhone 15 มาพร้อมชิป A16 Bionic, กล้องหลัก 48MP, Dynamic Island และพอร์ต USB-C รุ่นแรก',
    price: 32900,
    stock: 15,
    categoryId: 'iphone',
    category: 'iPhone',
    images: [ip15?.src],
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    name: 'Apple iPhone 15 Pro',
    description: 'iPhone 15 Pro ชิป A17 Pro ตัวแรงสุด, กรอบไทเทเนียม, กล้อง 48MP ProRAW และปุ่ม Action Button',
    price: 41900,
    stock: 8,
    categoryId: 'iphone',
    category: 'iPhone',
    images: [ip15pro?.src],
    createdAt: '2024-01-02T00:00:00.000Z',
  },
  {
    id: '3',
    name: 'Apple iPhone 15 Pro Max',
    description: 'iPhone 15 Pro Max จอ 6.7 นิ้ว Super Retina XDR, กล้อง Telephoto ซูม 5x, แบตอึดสุดในตระกูล iPhone',
    price: 48900,
    stock: 5,
    categoryId: 'iphone',
    category: 'iPhone',
    images: [ip15promax?.src],
    createdAt: '2024-01-03T00:00:00.000Z',
  },
  {
    id: '4',
    name: 'Apple iPhone 17',
    description: 'iPhone 17 รุ่นใหม่ล่าสุด ชิป A19, ดีไซน์บางเฉียบ, กล้อง 48MP ระบบใหม่ และ iOS 19',
    price: 34900,
    stock: 12,
    categoryId: 'iphone',
    category: 'iPhone',
    images: [ip17?.src],
    createdAt: '2024-01-04T00:00:00.000Z',
  },
  {
    id: '5',
    name: 'Apple iPhone 17 Pro',
    description: 'iPhone 17 Pro ชิป A19 Pro, กรอบไทเทเนียมเกรด 5, กล้อง ProMotion 48MP และ ProRes Video',
    price: 44900,
    stock: 25,
    categoryId: 'iphone',
    category: 'iPhone',
    images: [ip17pro?.src],
    createdAt: '2024-01-05T00:00:00.000Z',
  },
  {
    id: '6',
    name: 'Apple iPhone 17 Pro Max',
    description: 'iPhone 17 Pro Max จอ 6.9 นิ้ว ProMotion, แบตเตอรี่ใหญ่สุด, กล้อง Periscope ซูม 10x และ Wi-Fi 7',
    price: 52900,
    stock: 10,
    categoryId: 'iphone',
    category: 'iPhone',
    images: [ip17promax?.src],
    createdAt: '2024-01-06T00:00:00.000Z',
  },

]
