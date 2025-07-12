import type { LucideIcon } from "lucide-react"


interface User {
  name: string
  email: string
  avatar: string
}

interface App {
  name: string
  // logo: string
  // plan: string
}

interface BaseNavItem {
  title: string
  badge?: string
  icon?: LucideIcon
  hide?: boolean
}

type NavLink = BaseNavItem & {
  path: string
  children?: never
}

type NavCollapsible = BaseNavItem & {
  children: (BaseNavItem & { path: string })[]
  path?: never
}

type NavItem = NavCollapsible | NavLink

interface NavGroup {
  title: string
  children: NavItem[]
}

interface SidebarData {
  user: User
  app: App
  navGroups: NavGroup[]
}

// src/components/AddProduct/VariantSection/types.ts
 interface Variant {
  id: string;
  sku: string;
  barcode?: string;
  price: {
    mrp: number;
    sellingPrice: number;
    costPrice: number;
  };
  inventory: {
    stock: number;
    lowStockThreshold: number;
    backorder: boolean;
    trackInventory: boolean;
  };
  weight?: number;
  dimensions?: {
    length?: number;
    width?: number;
    height?: number;
  };
  images: string[];
  attributes: { 
    attribute: string;
    value: string;
  }[];
  isActive: boolean;
  isPublished: boolean;
}

 interface Attribute {
  _id: string;
  name: string;
  values: string[];
  isVariantAttribute: boolean;
}

 interface PriceRule {
  id: string;
  condition: string;
  adjustment: string;
  adjustmentType: 'fixed' | 'percentage';
}

 interface StockRule {
  id: string;
  condition: string;
  stock: number;
}


export type { NavCollapsible, NavGroup, NavItem, NavLink, SidebarData,Variant ,Attribute ,PriceRule,StockRule}
