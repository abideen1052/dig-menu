import type { MenuCategory, MenuItem } from "@/types/menu";

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "loaded-bomboloni",
    name: "Loaded Bomboloni",
    shortLabel: "Loaded Bomboloni",
    description: "Pillow-soft Italian doughnuts generously filled & glazed to order.",
  },
  {
    id: "milk-shakes",
    name: "Milk Shakes",
    shortLabel: "Milk Shakes",
    description: "Thick, creamy signature shakes blended rich and chilled.",
  },
  {
    id: "mini-pancakes",
    name: "Mini Pancakes",
    shortLabel: "Mini Pancakes",
    description: "Warm golden bite-sized pancakes drizzled with signature spreads.",
  },
];

/**
 * Centralized Maniac Desserts menu catalog.
 * To add Cloudinary media for any product, fill in `videoUrl`, `thumbnailUrl`,
 * or `imageUrl` with either a Cloudinary public ID (e.g., "bomboloni/choco-volcano")
 * or a full `https://res.cloudinary.com/...` CDN URL.
 */
export const MENU_ITEMS: MenuItem[] = [
  // CATEGORY 1: LOADED BOMBOLONI
  {
    id: "choco-volcano-bomboloni",
    name: "Choco Volcano",
    price: 140,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052792/maniac-desserts/loaded-bomboloni/i2v_4bdceab9e0734a348e54f9df6f724e0a.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051779/maniac-desserts/loaded-bomboloni/choco-volcano-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051779/maniac-desserts/loaded-bomboloni/choco-volcano-bomboloni.jpg",
    },
  },
  {
    id: "milky-way-bomboloni",
    name: "Milky Way",
    price: 150,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052918/maniac-desserts/loaded-bomboloni/i2v_4f605ade14274f1f9490324487d889ef.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051812/maniac-desserts/loaded-bomboloni/milky-way-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051812/maniac-desserts/loaded-bomboloni/milky-way-bomboloni.jpg",
    },
  },
  {
    id: "choco-almond-bomboloni",
    name: "Choco Almond",
    price: 150,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052922/maniac-desserts/loaded-bomboloni/i2v_d1cc0d0d64b34c8f81638afa0bf79e04.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051818/maniac-desserts/loaded-bomboloni/choco-almond-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051818/maniac-desserts/loaded-bomboloni/choco-almond-bomboloni.jpg",
    },
  },
  {
    id: "kunafa-pistachio-bomboloni",
    name: "Kunafa Pistachio",
    price: 170,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052911/maniac-desserts/loaded-bomboloni/i2v_45aee98fe6cd471d98c1715cbcecf81b.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051824/maniac-desserts/loaded-bomboloni/kunafa-pistachio-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051824/maniac-desserts/loaded-bomboloni/kunafa-pistachio-bomboloni.jpg",
    },
  },
  {
    id: "choco-kinder-bomboloni",
    name: "Choco Kinder",
    price: 160,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052929/maniac-desserts/loaded-bomboloni/i2v_c6951f32697a4b829d9a028707053bbf.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051831/maniac-desserts/loaded-bomboloni/choco-kinder-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051831/maniac-desserts/loaded-bomboloni/choco-kinder-bomboloni.jpg",
    },
  },
  {
    id: "nutella-hazelnut-bomboloni",
    name: "Nutella Hazelnut",
    price: 170,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052930/maniac-desserts/loaded-bomboloni/i2v_c6e5eae2ce7543cd9cdd4c67fcd4995a.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051837/maniac-desserts/loaded-bomboloni/nutella-hazelnut-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051837/maniac-desserts/loaded-bomboloni/nutella-hazelnut-bomboloni.jpg",
    },
  },
  {
    id: "pistachio-hazelnut-bomboloni",
    name: "Pistachio Hazelnut",
    price: 170,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052934/maniac-desserts/loaded-bomboloni/i2v_f6e8a726ae6644b59dbfc32118bfde87.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051844/maniac-desserts/loaded-bomboloni/pistachio-hazelnut-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051844/maniac-desserts/loaded-bomboloni/pistachio-hazelnut-bomboloni.jpg",
    },
  },
  {
    id: "kinder-hazelnut-bomboloni",
    name: "Kinder Hazelnut",
    price: 170,
    category: "loaded-bomboloni",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052911/maniac-desserts/loaded-bomboloni/i2v_397dd115b2a347f5a00b0c00c58cb7ec.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051850/maniac-desserts/loaded-bomboloni/kinder-hazelnut-bomboloni.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051850/maniac-desserts/loaded-bomboloni/kinder-hazelnut-bomboloni.jpg",
    },
  },

  // CATEGORY 2: MILK SHAKES
  {
    id: "lotus-shake",
    name: "Lotus Shake",
    price: 159,
    category: "milk-shakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052915/maniac-desserts/milk-shakes/i2v_169d37cd53654ee88dfbfe2e0bbc8b5a.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051791/maniac-desserts/milk-shakes/lotus-shake.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051791/maniac-desserts/milk-shakes/lotus-shake.jpg",
    },
  },
  {
    id: "hazelnut-shake",
    name: "Hazelnut Shake",
    price: 139,
    category: "milk-shakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052918/maniac-desserts/milk-shakes/i2v_d83c23764d8d427c9979cb9c193842dc.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051856/maniac-desserts/milk-shakes/hazelnut-shake.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051856/maniac-desserts/milk-shakes/hazelnut-shake.jpg",
    },
  },
  {
    id: "oreo-shake",
    name: "Oreo Shake",
    price: 139,
    category: "milk-shakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052915/maniac-desserts/milk-shakes/i2v_344da99559fd410dbcac428b9d76ec95.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051862/maniac-desserts/milk-shakes/oreo-shake.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051862/maniac-desserts/milk-shakes/oreo-shake.jpg",
    },
  },
  {
    id: "water",
    name: "Water",
    price: "10/20",
    category: "milk-shakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052934/maniac-desserts/milk-shakes/i2v_8c08f93a3c374c25a84bbce025e3bc47.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051868/maniac-desserts/milk-shakes/water.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051868/maniac-desserts/milk-shakes/water.jpg",
    },
  },

  // CATEGORY 3: MINI PANCAKES
  {
    id: "kitkat-crunch-pancakes",
    name: "Kitkat Crunch",
    price: 150,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052965/maniac-desserts/mini-pancakes/i2v_234247b6fc8940bc8bc04a2d18031caa.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051884/maniac-desserts/mini-pancakes/kitkat-crunch-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051884/maniac-desserts/mini-pancakes/kitkat-crunch-pancakes.jpg",
    },
  },
  {
    id: "choco-volcano-pancakes",
    name: "Choco Volcano",
    price: 140,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052946/maniac-desserts/mini-pancakes/i2v_398e09282e834ad39474e1103716bf8a.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051890/maniac-desserts/mini-pancakes/choco-volcano-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051890/maniac-desserts/mini-pancakes/choco-volcano-pancakes.jpg",
    },
  },
  {
    id: "cookie-cream-pancakes",
    name: "Cookie Cream",
    price: 140,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052945/maniac-desserts/mini-pancakes/i2v_b6c3a58531594f2abbece0e51370ab90.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051896/maniac-desserts/mini-pancakes/cookie-cream-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051896/maniac-desserts/mini-pancakes/cookie-cream-pancakes.jpg",
    },
  },
  {
    id: "choco-loaded-pancakes",
    name: "Choco Loaded",
    price: 150,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052954/maniac-desserts/mini-pancakes/i2v_b0060fc1b3fc4bc3bcb47ea2fe614cea.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051903/maniac-desserts/mini-pancakes/choco-loaded-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051903/maniac-desserts/mini-pancakes/choco-loaded-pancakes.jpg",
    },
  },
  {
    id: "nasty-nutella-pancakes",
    name: "Nasty Nutella",
    price: 160,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052957/maniac-desserts/mini-pancakes/i2v_ef320a4d02b649baac2e84b1622e2ef3.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051909/maniac-desserts/mini-pancakes/nasty-nutella-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051909/maniac-desserts/mini-pancakes/nasty-nutella-pancakes.jpg",
    },
  },
  {
    id: "lotus-biscoff-pancakes",
    name: "Lotus Biscoff",
    price: 170,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052945/maniac-desserts/mini-pancakes/i2v_a6b9b2a563d74b4a9c9f7160c24e1d95.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051914/maniac-desserts/mini-pancakes/lotus-biscoff-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051914/maniac-desserts/mini-pancakes/lotus-biscoff-pancakes.jpg",
    },
  },
  {
    id: "choco-kinder-pancakes",
    name: "Choco Kinder",
    price: 170,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052947/maniac-desserts/mini-pancakes/i2v_2db9defec27a4ef1861c3ee36ae6c607.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051920/maniac-desserts/mini-pancakes/choco-kinder-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051920/maniac-desserts/mini-pancakes/choco-kinder-pancakes.jpg",
    },
  },
  {
    id: "pistachio-kunafa-cream-pancakes",
    name: "Pistachio Kunafa Cream",
    price: 170,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052937/maniac-desserts/mini-pancakes/i2v_03ad387fddcd441bb0cca15fb534f162.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051926/maniac-desserts/mini-pancakes/pistachio-kunafa-cream-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051926/maniac-desserts/mini-pancakes/pistachio-kunafa-cream-pancakes.jpg",
    },
  },
  {
    id: "nutella-pistachio-pancakes",
    name: "Nutella + Pistachio",
    price: 170,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052957/maniac-desserts/mini-pancakes/i2v_cd3af528edfe4fc4a99197485f21ba99.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051932/maniac-desserts/mini-pancakes/nutella-pistachio-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051932/maniac-desserts/mini-pancakes/nutella-pistachio-pancakes.jpg",
    },
  },
  {
    id: "lotus-pistachio-pancakes",
    name: "Lotus + Pistachio",
    price: 170,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052933/maniac-desserts/mini-pancakes/i2v_189e05663c1947319d780221610e8f7d.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051937/maniac-desserts/mini-pancakes/lotus-pistachio-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051937/maniac-desserts/mini-pancakes/lotus-pistachio-pancakes.jpg",
    },
  },
  {
    id: "kinder-nutella-pancakes",
    name: "Kinder + Nutella",
    price: 170,
    category: "mini-pancakes",
    media: {
      type: "video",
      videoUrl:
        "https://res.cloudinary.com/demau5vju/video/upload/v1798052946/maniac-desserts/mini-pancakes/i2v_87df11f4ba4842c6abba2d04420e8329.mp4",
      thumbnailUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051944/maniac-desserts/mini-pancakes/kinder-nutella-pancakes.jpg",
      imageUrl:
        "https://res.cloudinary.com/demau5vju/image/upload/v1798051944/maniac-desserts/mini-pancakes/kinder-nutella-pancakes.jpg",
    },
  },
];

export function getMenuItemsByCategory(categoryId: MenuCategory["id"]): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.category === categoryId);
}
