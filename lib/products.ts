export interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  description: string
  sizes: string[]
  colors: string[]
  isNew?: boolean
  isSale?: boolean
  rating: number
  reviewCount: number
}

export const categories = ["All", "T-Shirts", "Traditional", "Streetwear", "Casual", "Jackets", "Athletic", "Hoodies"]

export const products: Product[] = [
  {
    id: 1,
    name: "Urban Casual Tee",
    price: 29.99,
    originalPrice: 39.99,
    image: "/images/product-1.jpg",
    category: "T-Shirts",
    description:
      "Comfortable urban casual t-shirt perfect for everyday wear. Made from premium cotton blend for ultimate comfort and durability.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Mustard", "Black", "White"],
    isSale: true,
    rating: 4.5,
    reviewCount: 128,
  },
  {
    id: 2,
    name: "Traditional Blue Kurta",
    price: 89.99,
    image: "/images/product-2.jpg",
    category: "Traditional",
    description:
      "Elegant traditional kurta crafted with attention to detail. Perfect for special occasions and cultural events.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blue", "White", "Cream"],
    isNew: true,
    rating: 4.8,
    reviewCount: 89,
  },
  {
    id: 3,
    name: "Streetwear Black Set",
    price: 149.99,
    image: "/images/product-3.jpg",
    category: "Streetwear",
    description:
      "Complete streetwear ensemble featuring modern design and premium materials. Includes matching accessories.",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Gray"],
    rating: 4.6,
    reviewCount: 203,
  },
  {
    id: 4,
    name: "Casual Desert Tee",
    price: 34.99,
    image: "/images/product-4.jpg",
    category: "T-Shirts",
    description: "Lightweight casual t-shirt with unique desert-inspired graphics. Perfect for outdoor adventures.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Tan", "Green", "Brown"],
    rating: 4.3,
    reviewCount: 156,
  },
  {
    id: 5,
    name: "Explorer Casual Wear",
    price: 79.99,
    image: "/images/product-5.jpg",
    category: "Casual",
    description: "Versatile casual wear designed for the modern explorer. Combines style with functionality.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Khaki", "Navy", "Olive"],
    rating: 4.4,
    reviewCount: 92,
  },
  {
    id: 6,
    name: "Night Out Jacket",
    price: 199.99,
    image: "/images/product-6.jpg",
    category: "Jackets",
    description: "Sophisticated jacket perfect for evening occasions. Premium materials and tailored fit.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Brown", "Black", "Navy"],
    isNew: true,
    rating: 4.7,
    reviewCount: 67,
  },
  {
    id: 7,
    name: "Athletic Hoodie Set",
    price: 119.99,
    originalPrice: 149.99,
    image: "/images/product-7.jpg",
    category: "Athletic",
    description:
      "Complete athletic set featuring moisture-wicking technology and ergonomic design for optimal performance.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Gray", "Navy"],
    isSale: true,
    rating: 4.5,
    reviewCount: 234,
  },
  {
    id: 8,
    name: "Casual Navy Hoodie",
    price: 69.99,
    image: "/images/product-8.jpg",
    category: "Hoodies",
    description: "Comfortable casual hoodie with modern fit. Perfect for layering and everyday comfort.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Gray", "Black"],
    rating: 4.2,
    reviewCount: 178,
  },
  {
    id: 9,
    name: "Premium Cotton Tee",
    price: 39.99,
    image: "/premium-cotton-t-shirt.png",
    category: "T-Shirts",
    description: "High-quality cotton t-shirt with superior comfort and durability. Essential wardrobe staple.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Gray"],
    rating: 4.6,
    reviewCount: 312,
  },
  {
    id: 10,
    name: "Denim Casual Jacket",
    price: 129.99,
    image: "/denim-casual-jacket.jpg",
    category: "Jackets",
    description: "Classic denim jacket with modern updates. Versatile piece that pairs with any outfit.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Black", "Light Blue"],
    rating: 4.4,
    reviewCount: 145,
  },
  {
    id: 11,
    name: "Performance Athletic Shorts",
    price: 49.99,
    image: "/athletic-performance-shorts.jpg",
    category: "Athletic",
    description: "High-performance athletic shorts with moisture-wicking fabric and comfortable fit.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Gray"],
    rating: 4.3,
    reviewCount: 198,
  },
  {
    id: 12,
    name: "Cozy Knit Sweater",
    price: 89.99,
    image: "/cozy-knit-sweater.jpg",
    category: "Casual",
    description: "Soft and cozy knit sweater perfect for cooler weather. Comfortable and stylish.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Gray", "Navy"],
    isNew: true,
    rating: 4.7,
    reviewCount: 87,
  },
]

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products
  return products.filter((product) => product.category === category)
}

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery),
  )
}
