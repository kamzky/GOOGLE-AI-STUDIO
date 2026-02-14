export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Midnight Amethyst Top",
    price: 45.00,
    description: "Handcrafted deep purple crochet top with intricate patterns.",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800",
    category: "Tops"
  },
  {
    id: 2,
    name: "Obsidian Lace Cardigan",
    price: 85.00,
    description: "Elegant black crochet cardigan perfect for evening wear.",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800",
    category: "Outerwear"
  },
  {
    id: 3,
    name: "Violet Bloom Beanie",
    price: 25.00,
    description: "Cozy purple beanie with floral crochet details.",
    image: "https://images.unsplash.com/photo-1576871333020-2210674efc27?auto=format&fit=crop&q=80&w=800",
    category: "Accessories"
  },
  {
    id: 4,
    name: "Dark Nebula Dress",
    price: 120.00,
    description: "Stunning floor-length crochet dress in deep black and purple gradients.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    category: "Dresses"
  },
  {
    id: 5,
    name: "Shadow Stitch Scarf",
    price: 35.00,
    description: "Soft, warm scarf with a unique shadowed texture.",
    image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=800",
    category: "Accessories"
  },
  {
    id: 6,
    name: "Purple Haze Halter",
    price: 40.00,
    description: "Vibrant purple halter neck top for summer nights.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    category: "Tops"
  }
];
