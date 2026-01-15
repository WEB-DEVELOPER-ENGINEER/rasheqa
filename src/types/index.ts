// Product types
export interface Product {
  id: string;
  slug: string;
  isActive: boolean;
  displayOrder: number;
  nameAr: string;
  nameEn: string | null;
  shortDescAr: string;
  longDescAr: string;
  taglineAr: string | null;
  benefitsListAr: string[] | null;
  whoItsForAr: string | null;
  priceAmount: number; // in piastres
  priceCurrency: string;
  compareAtPrice: number | null;
  pdfFilePath: string;
  fileSizeMb: number | null;
  pageCount: number | null;
  coverImageUrl: string | null;
  previewImages: string[] | null;
  averageRating: number | null;
  reviewCount: number;
  metaTitleAr: string | null;
  metaDescAr: string | null;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

// Order types
export interface Order {
  id: string;
  orderNumber: string;
  customerPhone: string;
  customerName: string;
  customerCountry: string | null;
  productId: string;
  productNameSnapshot: string;
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  paymentStatus: PaymentStatus;
  paymentProvider: string | null;
  paymentTransactionId: string | null;
  paymentMethod: string | null;
  paidAt: Date | null;
  downloaded: boolean;
  downloadCount: number;
  firstDownloadAt: Date | null;
  lastDownloadAt: Date | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  referrer: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
  updatedAt: Date;
  product?: Product;
  downloadLinks?: DownloadLink[];
}

export type PaymentStatus = 
  | 'PENDING_PAYMENT'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED'
  | 'PARTIALLY_REFUNDED';

// Download Link types
export interface DownloadLink {
  id: string;
  orderId: string;
  secureToken: string;
  deviceFingerprintHash: string | null;
  deviceBoundAt: Date | null;
  ipAddressFirstAccess: string | null;
  ipAddressLastAccess: string | null;
  viewCount: number;
  expiresAt: Date;
  isActive: boolean;
  firstAccessDeviceMeta: Record<string, unknown> | null;
  createdAt: Date;
  lastAccessedAt: Date | null;
  order?: Order;
}

// Refund types
export interface Refund {
  id: string;
  orderId: string;
  amount: number;
  reason: string;
  status: RefundStatus;
  processedBy: string | null;
  processedAt: Date | null;
  adminNotes: string | null;
  createdAt: Date;
  updatedAt: Date;
  order?: Order;
}

export type RefundStatus = 
  | 'REQUESTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED';

// Customer types
export interface Customer {
  id: string;
  phone: string;
  name: string | null;
  totalOrders: number;
  totalSpent: number;
  firstPurchaseAt: Date | null;
  lastPurchaseAt: Date | null;
  emailSubscribed: boolean;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Analytics types
export interface AnalyticsEvent {
  id: string;
  eventType: string;
  eventProperties: Record<string, unknown> | null;
  sessionId: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  deviceType: string | null;
  browser: string | null;
  os: string | null;
  country: string | null;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Checkout types
export interface CheckoutData {
  name: string;
  phone: string;
  productId: string;
}

export interface CreateOrderResponse {
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: string;
  redirectUrl: string;
}

// Admin Dashboard types
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  pendingRefunds: number;
  revenueThisMonth: number;
  ordersThisWeek: number;
}

export interface ConversionFunnel {
  pageViews: number;
  addToCart: number;
  checkoutStarted: number;
  purchases: number;
}

// Product form types
export interface ProductFormData {
  slug: string;
  nameAr: string;
  nameEn?: string;
  shortDescAr: string;
  longDescAr: string;
  taglineAr?: string;
  benefitsListAr?: string[];
  whoItsForAr?: string;
  priceAmount: number;
  compareAtPrice?: number;
  category: string;
  pdfFilePath: string;
  fileSizeMb?: number;
  pageCount?: number;
  coverImageUrl?: string;
  previewImages?: string[];
  metaTitleAr?: string;
  metaDescAr?: string;
  isActive: boolean;
  displayOrder: number;
}

// Section types
export interface Section {
  id: string;
  slug: string;
  isActive: boolean;
  displayOrder: number;
  nameAr: string;
  nameEn: string | null;
  descriptionAr: string | null;
  descriptionEn: string | null;
  iconName: string | null;
  iconColor: string | null;
  gradientFrom: string | null;
  gradientTo: string | null;
  bgColor: string | null;
  coverImageUrl: string | null;
  badgeText: string | null;
  badgeColor: string | null;
  metaTitleAr: string | null;
  metaDescAr: string | null;
  ogImage: string | null;
  showOnHomepage: boolean;
  showProductCount: boolean;
  featuresListAr: string[] | null;
  createdAt: Date;
  updatedAt: Date;
  products?: SectionProduct[];
  _count?: { products: number };
}

export interface SectionProduct {
  id: string;
  sectionId: string;
  productId: string;
  displayOrder: number;
  createdAt: Date;
  section?: Section;
  product?: Product;
}

export interface SectionWithProducts extends Section {
  products: (SectionProduct & { product: Product })[];
}

export interface SectionFormData {
  slug: string;
  nameAr: string;
  nameEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  iconName?: string;
  iconColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  bgColor?: string;
  coverImageUrl?: string;
  badgeText?: string;
  badgeColor?: string;
  metaTitleAr?: string;
  metaDescAr?: string;
  ogImage?: string;
  showOnHomepage?: boolean;
  showProductCount?: boolean;
  featuresListAr?: string[];
  isActive?: boolean;
  displayOrder?: number;
}
