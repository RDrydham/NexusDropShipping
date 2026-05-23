export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  specs: Record<string, string>;
  stock: number;
  sold: number;
  supplier: string;
  deliveryDays: string;
}

export const categories = [
  'All', 'Tech', 'Audio', 'Wearables', 'Home', 'Gaming', 'Lifestyle', 'Accessories'
];

export const products: Product[] = [
  {
    id: 1,
    name: "NeuroLink Pro Wireless Earbuds",
    price: 79.99,
    originalPrice: 149.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&q=80",
    category: "Audio",
    rating: 4.8,
    reviews: 2847,
    badge: "Best Seller",
    description: "Experience crystal-clear audio with our AI-enhanced noise cancellation technology. Adaptive sound profiles learn your preferences over time.",
    specs: { "Driver Size": "12mm", "Battery": "32hrs", "Connectivity": "Bluetooth 5.3", "Water Resistance": "IPX5", "Weight": "5.4g per bud" },
    stock: 23,
    sold: 12453,
    supplier: "CJ Dropshipping",
    deliveryDays: "3-7"
  },
  {
    id: 2,
    name: "Quantum X Smart Watch Ultra",
    price: 199.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80",
    category: "Wearables",
    rating: 4.9,
    reviews: 5231,
    badge: "AI Pick",
    description: "The most advanced AI-powered smartwatch with health monitoring, fitness tracking, and seamless connectivity.",
    specs: { "Display": "1.9\" AMOLED", "Battery": "7 days", "Sensors": "SpO2, ECG, Temp", "Water Resistance": "5ATM", "OS": "WearOS 5" },
    stock: 15,
    sold: 28764,
    supplier: "Zendrop",
    deliveryDays: "2-5"
  },
  {
    id: 3,
    name: "AeroFloat Magnetic Levitation Speaker",
    price: 129.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    category: "Audio",
    rating: 4.7,
    reviews: 1893,
    badge: "Trending",
    description: "Floating speaker with 360° immersive sound. A mesmerizing centerpiece that delivers audiophile-grade quality.",
    specs: { "Output": "20W", "Battery": "8hrs", "Connectivity": "BT 5.2 + WiFi", "Driver": "Full Range + Bass", "Weight": "680g" },
    stock: 8,
    sold: 6721,
    supplier: "AliExpress",
    deliveryDays: "5-12"
  },
  {
    id: 4,
    name: "HoloLens AR Smart Glasses",
    price: 299.99,
    originalPrice: 599.99,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
    category: "Tech",
    rating: 4.6,
    reviews: 943,
    badge: "New",
    description: "Step into the future with AR-enabled smart glasses. Navigate, communicate, and experience augmented reality everywhere.",
    specs: { "Display": "Micro OLED", "FOV": "52°", "Battery": "6hrs", "Weight": "78g", "Camera": "12MP" },
    stock: 5,
    sold: 3421,
    supplier: "CJ Dropshipping",
    deliveryDays: "4-8"
  },
  {
    id: 5,
    name: "NexCharge 100W GaN Charger",
    price: 49.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80",
    category: "Tech",
    rating: 4.8,
    reviews: 4562,
    badge: "Best Seller",
    description: "Ultra-compact 100W GaN charger with 4 ports. Charge all your devices simultaneously at maximum speed.",
    specs: { "Power": "100W Max", "Ports": "2x USB-C, 2x USB-A", "Tech": "GaN III", "Size": "60x60x32mm", "Weight": "120g" },
    stock: 42,
    sold: 19832,
    supplier: "DSers",
    deliveryDays: "2-4"
  },
  {
    id: 6,
    name: "CloudRest Ergonomic Desk Chair",
    price: 349.99,
    originalPrice: 699.99,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80",
    category: "Home",
    rating: 4.9,
    reviews: 3187,
    badge: "Premium",
    description: "NASA-inspired ergonomic chair with adaptive lumbar support, cooling mesh, and zero-gravity recline.",
    specs: { "Material": "Aerospace Mesh", "Recline": "0-135°", "Weight Capacity": "150kg", "Armrests": "4D Adjustable", "Warranty": "10 Years" },
    stock: 12,
    sold: 8943,
    supplier: "CJ Dropshipping",
    deliveryDays: "5-10"
  },
  {
    id: 7,
    name: "PhantomX Pro Gaming Mouse",
    price: 69.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
    category: "Gaming",
    rating: 4.8,
    reviews: 7621,
    badge: "Hot",
    description: "Ultra-lightweight gaming mouse with 25K DPI sensor, customizable RGB, and 80-hour battery life.",
    specs: { "Sensor": "25,600 DPI", "Weight": "58g", "Battery": "80hrs", "Switches": "Optical", "Polling": "4000Hz" },
    stock: 31,
    sold: 34521,
    supplier: "Zendrop",
    deliveryDays: "2-5"
  },
  {
    id: 8,
    name: "LunaGlow Smart LED Panel",
    price: 89.99,
    originalPrice: 179.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    category: "Home",
    rating: 4.7,
    reviews: 2156,
    badge: "Trending",
    description: "Modular smart LED light panels with 16M colors, music sync, and voice control. Transform any room instantly.",
    specs: { "Colors": "16M+", "Control": "App + Voice", "Panels": "9 Modular", "Brightness": "800 lm", "Compatible": "Alexa, Google" },
    stock: 19,
    sold: 11234,
    supplier: "AliExpress",
    deliveryDays: "4-9"
  },
  {
    id: 9,
    name: "Aura Pro Fitness Tracker Band",
    price: 59.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80",
    category: "Wearables",
    rating: 4.6,
    reviews: 3892,
    badge: "Sale",
    description: "Advanced fitness tracker with continuous heart rate, sleep analysis, stress monitoring, and 14-day battery.",
    specs: { "Display": "1.47\" AMOLED", "Battery": "14 days", "Sensors": "HR, SpO2", "Water": "5ATM", "Weight": "26g" },
    stock: 55,
    sold: 22341,
    supplier: "DSers",
    deliveryDays: "2-5"
  },
  {
    id: 10,
    name: "VortexAir Portable Projector 4K",
    price: 249.99,
    originalPrice: 499.99,
    image: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=600&q=80",
    category: "Tech",
    rating: 4.8,
    reviews: 1654,
    badge: "AI Pick",
    description: "Pocket-sized 4K projector with auto keystone, AI scene optimization, and built-in streaming apps.",
    specs: { "Resolution": "4K UHD", "Brightness": "1200 ANSI", "Throw": "0.25:1", "Audio": "Harman Kardon", "Battery": "3hrs" },
    stock: 7,
    sold: 5432,
    supplier: "CJ Dropshipping",
    deliveryDays: "4-8"
  },
  {
    id: 11,
    name: "ZenPod Mini Air Purifier",
    price: 39.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
    category: "Lifestyle",
    rating: 4.5,
    reviews: 2987,
    badge: "Eco",
    description: "Desktop air purifier with HEPA H13 filter, UV-C sterilization, and real-time air quality display.",
    specs: { "Filter": "HEPA H13", "Coverage": "200 sqft", "Noise": "22dB", "Features": "UV-C, Ionizer", "Filter Life": "6 months" },
    stock: 67,
    sold: 15678,
    supplier: "Zendrop",
    deliveryDays: "3-6"
  },
  {
    id: 12,
    name: "TitanGrip MagSafe Power Bank",
    price: 44.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
    category: "Accessories",
    rating: 4.7,
    reviews: 5432,
    badge: "Best Seller",
    description: "10,000mAh magnetic power bank with 15W wireless + 25W wired charging. Ultra-slim and airline approved.",
    specs: { "Capacity": "10,000mAh", "Wireless": "15W MagSafe", "Wired": "25W PD", "Weight": "180g", "Size": "96x66x16mm" },
    stock: 38,
    sold: 27654,
    supplier: "DSers",
    deliveryDays: "2-4"
  }
];

export const flashDeals = products.filter(p => [1, 3, 5, 7, 9, 12].includes(p.id));
export const trendingProducts = products.filter(p => ['Trending', 'Hot', 'Best Seller'].includes(p.badge || ''));
export const aiPicks = products.filter(p => p.badge === 'AI Pick' || p.rating >= 4.8);
