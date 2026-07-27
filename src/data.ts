export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'koda',
    name: 'Fauteuil Koda',
    category: 'Fauteuils',
    price: 899,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=900&auto=format&fit=crop',
    badge: 'Bestseller',
  },
  {
    id: 'dana',
    name: 'Canapé Dana',
    category: 'Canapés',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=900&auto=format&fit=crop',
    badge: 'New',
  },
  {
    id: 'verta',
    name: 'Chaise Verta',
    category: 'Chaises',
    price: 459,
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 'lowa',
    name: 'Table basse Lowa',
    category: 'Tables',
    price: 649,
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=900&auto=format&fit=crop',
  },
]

export const heroPreviews = [
  {
    name: 'Koda',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Dana',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Verta',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=400&auto=format&fit=crop',
  },
]

export const categories = [
  {
    name: 'Fauteuils',
    description: 'Pour ralentir vraiment',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=900&auto=format&fit=crop',
  },
  {
    name: 'Chaises',
    description: 'Les lignes essentielles',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=900&auto=format&fit=crop',
  },
  {
    name: 'Canapés',
    description: 'La douceur à partager',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=900&auto=format&fit=crop',
  },
]
