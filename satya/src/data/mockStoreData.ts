export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: 'Dresses' | 'Sarees' | 'Kurtis' | 'Tops' | 'Jeans' | 'Footwear' | 'Bags';
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  reorderLevel: number;
  status: 'IN STOCK' | 'LOW STOCK' | 'OUT OF STOCK';
  image: string;
  description: string;
  fabric: string;
  salesCount: number;
  weeklyGrowthPercent?: number;
  isFeatured?: boolean;
  costPrice: number;
}

export interface OrderItem {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  productName: string;
  productId: string;
  productImage: string;
  quantity: number;
  amount: number;
  paymentMethod: 'UPI / GPay' | 'Credit Card' | 'Net Banking' | 'Cash on Delivery';
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  time: string;
  shippingAddress: string;
}

export interface CustomerItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  status: 'VIP' | 'Active' | 'New' | 'Inactive';
  preferredCategory: string;
  avatar: string;
}

export interface SmartRecommendation {
  id: string;
  type: 'LOW_STOCK' | 'FAST_SELLER' | 'SLOW_MOVING' | 'CUSTOMER_INSIGHT' | 'PROFIT_MARGIN';
  title: string;
  targetProduct: string;
  productId?: string;
  metricLabel: string;
  metricValue: string;
  description: string;
  recommendation: string;
  actionType: 'RESTOCK' | 'FEATURE' | 'DISCOUNT' | 'BUNDLE' | 'VIEW';
  actionPayload?: any;
  severity: 'critical' | 'opportunity' | 'warning' | 'insight';
  impactScore: string;
  isExecuted?: boolean;
}

export const FALLBACK_FASHION_IMG = 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop';

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-101',
    sku: 'LUX-DR-01',
    name: 'Floral Midi Dress',
    category: 'Dresses',
    price: 2499,
    originalPrice: 3499,
    discountPercent: 28,
    rating: 4.9,
    reviewsCount: 142,
    stock: 8,
    reorderLevel: 15,
    status: 'LOW STOCK',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    description: 'Breezy sweetheart neckline with smocked bodice and romantic pastel florals.',
    fabric: 'Pure Georgette with Voile Lining',
    salesCount: 184,
    weeklyGrowthPercent: 28,
    isFeatured: true,
    costPrice: 1100
  },
  {
    id: 'prod-102',
    sku: 'LUX-DR-02',
    name: 'Elegant Black Dress',
    category: 'Dresses',
    price: 3899,
    originalPrice: 4999,
    discountPercent: 22,
    rating: 5.0,
    reviewsCount: 98,
    stock: 42,
    reorderLevel: 10,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
    description: 'Timeless noir silhouette with architectural square neck and contouring stretch.',
    fabric: 'Crepe Stretch Blend',
    salesCount: 156,
    weeklyGrowthPercent: 14,
    isFeatured: true,
    costPrice: 1750
  },
  {
    id: 'prod-103',
    sku: 'LUX-DR-03',
    name: 'Summer Maxi Dress',
    category: 'Dresses',
    price: 2899,
    originalPrice: 3899,
    discountPercent: 25,
    rating: 4.8,
    reviewsCount: 76,
    stock: 24,
    reorderLevel: 12,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop',
    description: 'Sunlit terracotta tiered hem with delicate adjustable ties and open back.',
    fabric: '100% Organic Linen Blend',
    salesCount: 112,
    weeklyGrowthPercent: 9,
    isFeatured: false,
    costPrice: 1300
  },
  {
    id: 'prod-104',
    sku: 'LUX-DR-04',
    name: 'Satin Party Dress',
    category: 'Dresses',
    price: 4499,
    originalPrice: 5999,
    discountPercent: 25,
    rating: 4.9,
    reviewsCount: 110,
    stock: 4,
    reorderLevel: 15,
    status: 'LOW STOCK',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    description: 'Liquid sheen satin slip dress tailored on bias with fluid cowl drape.',
    fabric: 'Mulberry Satin Silk',
    salesCount: 139,
    weeklyGrowthPercent: 22,
    isFeatured: true,
    costPrice: 1950
  },
  {
    id: 'prod-105',
    sku: 'LUX-SR-01',
    name: 'Silk Saree',
    category: 'Sarees',
    price: 6999,
    originalPrice: 8999,
    discountPercent: 22,
    rating: 5.0,
    reviewsCount: 165,
    stock: 35,
    reorderLevel: 10,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    description: 'Pure Banarasi handloom weave with royal golden zari kadwa borders.',
    fabric: 'Pure Khaddi Silk Georgette',
    salesCount: 94,
    weeklyGrowthPercent: 18,
    isFeatured: true,
    costPrice: 3400
  },
  {
    id: 'prod-106',
    sku: 'LUX-KT-01',
    name: 'Designer Kurti',
    category: 'Kurtis',
    price: 1899,
    originalPrice: 2499,
    discountPercent: 24,
    rating: 4.6,
    reviewsCount: 48,
    stock: 68,
    reorderLevel: 20,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    description: 'Intricate Lucknowi Chikankari shadow work on ethereal pastel modal.',
    fabric: 'Mulmul Modal Cotton',
    salesCount: 22,
    weeklyGrowthPercent: -8,
    isFeatured: false,
    costPrice: 850
  },
  {
    id: 'prod-107',
    sku: 'LUX-JN-01',
    name: 'Casual Denim Jeans',
    category: 'Jeans',
    price: 2199,
    originalPrice: 2999,
    discountPercent: 26,
    rating: 4.8,
    reviewsCount: 82,
    stock: 52,
    reorderLevel: 15,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    description: 'Vintage indigo high-waist straight fit with structured premium stretch.',
    fabric: '99% Ringspun Cotton, 1% Spandex',
    salesCount: 145,
    weeklyGrowthPercent: 12,
    isFeatured: false,
    costPrice: 920
  },
  {
    id: 'prod-108',
    sku: 'LUX-TP-01',
    name: 'Oversized Top',
    category: 'Tops',
    price: 1499,
    originalPrice: 1999,
    discountPercent: 25,
    rating: 4.7,
    reviewsCount: 64,
    stock: 38,
    reorderLevel: 12,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1534126511673-b6899657816a?q=80&w=800&auto=format&fit=crop',
    description: 'Relaxed drop-shoulder silk-cotton blend top with mother-of-pearl buttons.',
    fabric: 'Fine Cotton Silk Weave',
    salesCount: 88,
    weeklyGrowthPercent: 7,
    isFeatured: false,
    costPrice: 620
  },
  {
    id: 'prod-109',
    sku: 'LUX-FW-01',
    name: 'Heels',
    category: 'Footwear',
    price: 3299,
    originalPrice: 4299,
    discountPercent: 23,
    rating: 4.7,
    reviewsCount: 56,
    stock: 0,
    reorderLevel: 10,
    status: 'OUT OF STOCK',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop',
    description: 'Sculpted 3-inch flared block heel sandals with cushioned memory foam.',
    fabric: 'Vegan Soft Nappa Leather',
    salesCount: 104,
    weeklyGrowthPercent: 16,
    isFeatured: false,
    costPrice: 1400
  },
  {
    id: 'prod-110',
    sku: 'LUX-BG-01',
    name: 'Handbag',
    category: 'Bags',
    price: 4199,
    originalPrice: 5499,
    discountPercent: 23,
    rating: 4.9,
    reviewsCount: 88,
    stock: 19,
    reorderLevel: 8,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop',
    description: 'Structured diamond quilted leather shoulder bag with gold-tone hardware.',
    fabric: 'Calfskin Vegan Grain Leather',
    salesCount: 78,
    weeklyGrowthPercent: 19,
    isFeatured: true,
    costPrice: 1800
  },
  {
    id: 'prod-111',
    sku: 'LUX-KT-02',
    name: 'Cotton Kurti',
    category: 'Kurtis',
    price: 1299,
    originalPrice: 1799,
    discountPercent: 27,
    rating: 4.6,
    reviewsCount: 92,
    stock: 18,
    reorderLevel: 10,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop',
    description: 'Breathable handblock printed A-line everyday cotton kurti set.',
    fabric: '100% Khadi Handspun Cotton',
    salesCount: 162,
    weeklyGrowthPercent: 11,
    isFeatured: false,
    costPrice: 540
  },
  {
    id: 'prod-112',
    sku: 'LUX-DR-05',
    name: 'Evening Gown',
    category: 'Dresses',
    price: 8499,
    originalPrice: 10999,
    discountPercent: 22,
    rating: 5.0,
    reviewsCount: 118,
    stock: 14,
    reorderLevel: 5,
    status: 'IN STOCK',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800&auto=format&fit=crop',
    description: 'High-slit red carpet evening gown with hand-stitched beadwork.',
    fabric: 'Silk Shimmer Taffeta',
    salesCount: 44,
    weeklyGrowthPercent: 15,
    isFeatured: true,
    costPrice: 3800
  }
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: 'ORD-8421',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@example.com',
    customerPhone: '+91 98450 12345',
    productName: 'Floral Midi Dress',
    productId: 'prod-101',
    productImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    quantity: 2,
    amount: 4998,
    paymentMethod: 'UPI / GPay',
    status: 'Delivered',
    date: 'Today, Aug 17',
    time: '14:32',
    shippingAddress: '402, Lotus Orchid, Bandra West, Mumbai 400050'
  },
  {
    id: 'ORD-8422',
    customerName: 'Ananya Reddy',
    customerEmail: 'ananya.reddy@example.com',
    customerPhone: '+91 97110 88776',
    productName: 'Silk Saree',
    productId: 'prod-105',
    productImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 6999,
    paymentMethod: 'Credit Card',
    status: 'Shipped',
    date: 'Today, Aug 17',
    time: '11:15',
    shippingAddress: '12-A, Jubilee Hills, Road No. 36, Hyderabad 500033'
  },
  {
    id: 'ORD-8423',
    customerName: 'Meera Kapoor',
    customerEmail: 'meera.k@example.com',
    customerPhone: '+91 99201 44556',
    productName: 'Satin Party Dress',
    productId: 'prod-104',
    productImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 4499,
    paymentMethod: 'Net Banking',
    status: 'Processing',
    date: 'Today, Aug 17',
    time: '09:40',
    shippingAddress: '88, Golf Links, New Delhi 110003'
  },
  {
    id: 'ORD-8424',
    customerName: 'Ritu Singhal',
    customerEmail: 'ritu.singhal@example.com',
    customerPhone: '+91 98102 33221',
    productName: 'Casual Denim Jeans',
    productId: 'prod-107',
    productImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 2199,
    paymentMethod: 'Cash on Delivery',
    status: 'Confirmed',
    date: 'Today, Aug 17',
    time: '08:20',
    shippingAddress: '7th Cross, Indiranagar, Bangalore 560038'
  },
  {
    id: 'ORD-8425',
    customerName: 'Deepika Rao',
    customerEmail: 'deepika.rao@example.com',
    customerPhone: '+91 98840 99881',
    productName: 'Designer Kurti',
    productId: 'prod-106',
    productImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    quantity: 2,
    amount: 3798,
    paymentMethod: 'UPI / GPay',
    status: 'Pending',
    date: 'Today, Aug 17',
    time: '07:15',
    shippingAddress: '45, Boat Club Road, Chennai 600028'
  },
  {
    id: 'ORD-8426',
    customerName: 'Tanya Verma',
    customerEmail: 'tanya.verma@example.com',
    customerPhone: '+91 98765 43210',
    productName: 'Evening Gown',
    productId: 'prod-112',
    productImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 8499,
    paymentMethod: 'Credit Card',
    status: 'Confirmed',
    date: 'Yesterday, Aug 16',
    time: '19:45',
    shippingAddress: 'Villa 14, Palm Meadows, Whitefield, Bangalore 560066'
  },
  {
    id: 'ORD-8427',
    customerName: 'Pooja Patel',
    customerEmail: 'pooja.patel@example.com',
    customerPhone: '+91 94260 11223',
    productName: 'Summer Maxi Dress',
    productId: 'prod-103',
    productImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 2899,
    paymentMethod: 'UPI / GPay',
    status: 'Delivered',
    date: 'Yesterday, Aug 16',
    time: '16:10',
    shippingAddress: '202, Shivalik Heights, Bodakdev, Ahmedabad 380054'
  },
  {
    id: 'ORD-8428',
    customerName: 'Sneha Nair',
    customerEmail: 'sneha.nair@example.com',
    customerPhone: '+91 98470 55443',
    productName: 'Oversized Top',
    productId: 'prod-108',
    productImage: 'https://images.unsplash.com/photo-1534126511673-b6899657816a?q=80&w=800&auto=format&fit=crop',
    quantity: 3,
    amount: 4497,
    paymentMethod: 'Credit Card',
    status: 'Shipped',
    date: 'Yesterday, Aug 16',
    time: '14:20',
    shippingAddress: 'Kakkanad Infopark Road, Kochi 682030'
  },
  {
    id: 'ORD-8429',
    customerName: 'Neha Gupta',
    customerEmail: 'neha.gupta@example.com',
    customerPhone: '+91 99112 77665',
    productName: 'Heels',
    productId: 'prod-109',
    productImage: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 3299,
    paymentMethod: 'Cash on Delivery',
    status: 'Cancelled',
    date: 'Aug 15',
    time: '18:00',
    shippingAddress: 'Sector 50, Nirvana Country, Gurugram 122018'
  },
  {
    id: 'ORD-8430',
    customerName: 'Kavita Joshi',
    customerEmail: 'kavita.joshi@example.com',
    customerPhone: '+91 98230 44332',
    productName: 'Cotton Kurti',
    productId: 'prod-111',
    productImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop',
    quantity: 2,
    amount: 2598,
    paymentMethod: 'UPI / GPay',
    status: 'Delivered',
    date: 'Aug 14',
    time: '12:30',
    shippingAddress: 'Aundh Chest Hospital Road, Pune 411007'
  },
  {
    id: 'ORD-8431',
    customerName: 'Shweta Menon',
    customerEmail: 'shweta.menon@example.com',
    customerPhone: '+91 97401 88992',
    productName: 'Floral Midi Dress',
    productId: 'prod-101',
    productImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 2499,
    paymentMethod: 'Credit Card',
    status: 'Delivered',
    date: 'Aug 13',
    time: '10:15',
    shippingAddress: 'Koramangala 4th Block, Bangalore 560034'
  },
  {
    id: 'ORD-8432',
    customerName: 'Radhika Roy',
    customerEmail: 'radhika.roy@example.com',
    customerPhone: '+91 98300 11998',
    productName: 'Satin Party Dress',
    productId: 'prod-104',
    productImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    quantity: 1,
    amount: 4499,
    paymentMethod: 'UPI / GPay',
    status: 'Delivered',
    date: 'Aug 12',
    time: '15:50',
    shippingAddress: 'Salt Lake Sector 5, Kolkata 700091'
  }
];

export const INITIAL_CUSTOMERS: CustomerItem[] = [
  {
    id: 'cust-01',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98450 12345',
    city: 'Mumbai',
    totalOrders: 12,
    totalSpent: 38400,
    lastOrderDate: 'Today',
    status: 'VIP',
    preferredCategory: 'Dresses',
    avatar: 'PS'
  },
  {
    id: 'cust-02',
    name: 'Ananya Reddy',
    email: 'ananya.reddy@example.com',
    phone: '+91 97110 88776',
    city: 'Hyderabad',
    totalOrders: 8,
    totalSpent: 45200,
    lastOrderDate: 'Today',
    status: 'VIP',
    preferredCategory: 'Sarees',
    avatar: 'AR'
  },
  {
    id: 'cust-03',
    name: 'Meera Kapoor',
    email: 'meera.k@example.com',
    phone: '+91 99201 44556',
    city: 'New Delhi',
    totalOrders: 5,
    totalSpent: 26500,
    lastOrderDate: 'Today',
    status: 'Active',
    preferredCategory: 'Dresses',
    avatar: 'MK'
  },
  {
    id: 'cust-04',
    name: 'Tanya Verma',
    email: 'tanya.verma@example.com',
    phone: '+91 98765 43210',
    city: 'Bangalore',
    totalOrders: 7,
    totalSpent: 52100,
    lastOrderDate: 'Yesterday',
    status: 'VIP',
    preferredCategory: 'Dresses',
    avatar: 'TV'
  },
  {
    id: 'cust-05',
    name: 'Deepika Rao',
    email: 'deepika.rao@example.com',
    phone: '+91 98840 99881',
    city: 'Chennai',
    totalOrders: 3,
    totalSpent: 9800,
    lastOrderDate: 'Today',
    status: 'Active',
    preferredCategory: 'Kurtis',
    avatar: 'DR'
  },
  {
    id: 'cust-06',
    name: 'Pooja Patel',
    email: 'pooja.patel@example.com',
    phone: '+91 94260 11223',
    city: 'Ahmedabad',
    totalOrders: 4,
    totalSpent: 14200,
    lastOrderDate: 'Yesterday',
    status: 'Active',
    preferredCategory: 'Dresses',
    avatar: 'PP'
  },
  {
    id: 'cust-07',
    name: 'Sneha Nair',
    email: 'sneha.nair@example.com',
    phone: '+91 98470 55443',
    city: 'Kochi',
    totalOrders: 3,
    totalSpent: 11400,
    lastOrderDate: 'Yesterday',
    status: 'Active',
    preferredCategory: 'Tops',
    avatar: 'SN'
  },
  {
    id: 'cust-08',
    name: 'Neha Gupta',
    email: 'neha.gupta@example.com',
    phone: '+91 99112 77665',
    city: 'Gurugram',
    totalOrders: 1,
    totalSpent: 3299,
    lastOrderDate: '2 days ago',
    status: 'New',
    preferredCategory: 'Footwear',
    avatar: 'NG'
  },
  {
    id: 'cust-09',
    name: 'Kavita Joshi',
    email: 'kavita.joshi@example.com',
    phone: '+91 98230 44332',
    city: 'Pune',
    totalOrders: 6,
    totalSpent: 19800,
    lastOrderDate: '3 days ago',
    status: 'Active',
    preferredCategory: 'Kurtis',
    avatar: 'KJ'
  },
  {
    id: 'cust-10',
    name: 'Shweta Menon',
    email: 'shweta.menon@example.com',
    phone: '+91 97401 88992',
    city: 'Bangalore',
    totalOrders: 4,
    totalSpent: 16500,
    lastOrderDate: '4 days ago',
    status: 'Active',
    preferredCategory: 'Dresses',
    avatar: 'SM'
  }
];

export const CATEGORY_METRICS = [
  { name: 'Dresses', share: 42, revenue: 77553, growth: '+28%', color: '#BE3B60' },
  { name: 'Sarees', share: 22, revenue: 40623, growth: '+18%', color: '#D4AF37' },
  { name: 'Bags', share: 14, revenue: 25851, growth: '+19%', color: '#6366F1' },
  { name: 'Kurtis', share: 10, revenue: 18465, growth: '-4%', color: '#10B981' },
  { name: 'Jeans', share: 7, revenue: 12925, growth: '+12%', color: '#0EA5E9' },
  { name: 'Footwear', share: 5, revenue: 9233, growth: '+16%', color: '#F59E0B' }
];

export const REVENUE_TIMELINE = [
  { day: 'Mon', revenue: 22400, orders: 11 },
  { day: 'Tue', revenue: 26800, orders: 14 },
  { day: 'Wed', revenue: 24100, orders: 12 },
  { day: 'Thu', revenue: 31500, orders: 17 },
  { day: 'Fri', revenue: 38200, orders: 19 },
  { day: 'Sat', revenue: 44650, orders: 24 },
  { day: 'Sun', revenue: 52000, orders: 28 }
];
