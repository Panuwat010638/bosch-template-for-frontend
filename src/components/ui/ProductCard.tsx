'use client'

import Image from 'next/image'
import { Product } from '@/types'
import { formatPrice, getStockStatus, truncateText } from '@/lib/utils'
import Badge from './Badge'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const stockStatus = getStockStatus(product.stock)

  const stockVariant = {
    green: 'green',
    yellow: 'yellow',
    red: 'red',
    gray: 'gray',
  }[stockStatus.color] as 'green' | 'yellow' | 'red' | 'gray'

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative aspect-square">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Stock Badge */}
        <div className="absolute top-2 right-2">
          <Badge variant={stockVariant}>{stockStatus.text}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <Badge variant="blue" className="mb-2">
          {product.category}
        </Badge>

        {/* Name */}
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {truncateText(product.description, 80)}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-gray-500">
            คงเหลือ {product.stock} ชิ้น
          </span>
        </div>
      </div>
    </div>
  )
}
