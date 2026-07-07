// ────────────────────────────────────────────────
//  SHARED TYPES — Đồ Gỗ Quốc Hiệu
// ────────────────────────────────────────────────

export interface WoodMaterial {
  _id: string;
  code: string;
  name: string;
  description: string;
  colorHex: string;
  priceTier: 'standard' | 'premium' | 'luxury';
  imageUrl: string;
  isActive: boolean;
  sortOrder: number;
}

export interface CategoryWoodInfo {
  code: string;
  name: string;
  colorHex: string;
}

export interface Category {
  _id: string;
  parentId: string | null;
  woodMaterialId: string | null;
  woodMaterialInfo: CategoryWoodInfo | null;
  code: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  level: 1 | 2;
  sortOrder: number;
  isActive: boolean;
  children?: Category[];
}

// ── Product ──────────────────────────────────────

export interface ProductCategoryInfo {
  name: string;
  slug: string;
  parentName: string;
  woodName: string;
  woodCode: string;
  woodColorHex: string;
}

export interface VariantDimensions {
  length: number | null;
  width: number | null;
  height: number | null;
  depth: number | null;
}

export interface VariantOptions {
  size: string;
  color: string;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';
export type InventoryPolicy = 'deny' | 'continue';

export interface ProductVariant {
  _id: string;
  sku: string;
  title: string;
  price: number;
  compareAtPrice: number;
  inventoryQuantity: number;
  inventoryPolicy: InventoryPolicy;
  lowStockThreshold: number;
  stockStatus: StockStatus;
  isAvailable: boolean;
  dimensions: VariantDimensions;
  sizeLabel: string;
  weightKg: number;
  options: VariantOptions;
}

export interface ProductImage {
  _id?: string;
  url: string;
  publicId: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductStats {
  viewCount: number;
  soldCount: number;
  reviewCount: number;
  averageRating: number;
}

export type ProductStatus = 'draft' | 'published' | 'archived';

export interface Product {
  _id: string;
  categoryId: string | null;
  categoryInfo: ProductCategoryInfo | null;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  status: ProductStatus;
  isCustomOrder: boolean;
  isFeatured: boolean;
  images: ProductImage[];
  variants: ProductVariant[];
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  sortOrder: number;
  publishedAt: string | null;
  stats: ProductStats;
  createdAt: string;
  updatedAt: string;
}

// ── Cart ─────────────────────────────────────────

export interface CartItemSnapshot {
  name: string;
  slug: string;
  variantTitle: string;
  price: number;
  imageUrl: string;
  woodName: string;
}

export interface CartItem {
  _id: string;
  productId: string;
  variantSku: string;
  quantity: number;
  snapshot: CartItemSnapshot;
}

export interface Cart {
  _id?: string;
  sessionId?: string;
  items: CartItem[];
  expiresAt?: string;
}

// ── Order ────────────────────────────────────────

export interface ContactInfo {
  name: string;
  phone: string;
  address?: string;
  note?: string;
}

export interface OrderItem {
  productId: string;
  variantSku: string;
  productName: string;
  variantTitle: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export type OrderStatus = 'pending' | 'contacted' | 'confirmed' | 'cancelled';

export interface Order {
  _id: string;
  sessionId?: string;
  contactInfo: ContactInfo;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  adminNote: string;
  contactedAt: string | null;
  createdAt: string;
}

// ── Post ─────────────────────────────────────────

export type PostStatus = 'draft' | 'published';

export interface Post {
  _id: string;
  adminId: string | null;
  adminName: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnailUrl: string;
  thumbnailPublicId: string;
  categoryTag: string;
  tags: string[];
  status: PostStatus;
  isFeatured?: boolean;
  viewCount: number;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string | null;
  createdAt: string;
}

// ── Media ────────────────────────────────────────

export interface Media {
  _id: string;
  publicId: string;
  url: string;
  folder: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  altText: string;
  createdAt: string;
}

// ── Admin ────────────────────────────────────────

export type AdminRole = 'super_admin' | 'editor';

export interface Admin {
  _id: string;
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  lastLoginAt: string | null;
}

// ── API Response wrapper ─────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}
