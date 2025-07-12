// src/schemas/productSchema.ts
import Joi from "joi";

const objectId = Joi.string().regex(/^[0-9a-fA-F]{24}$/).message("Invalid ObjectId");

// Content Block Schema
const contentBlockSchema = Joi.object({
  type: Joi.string()
    .valid("paragraph", "heading", "list", "image", "table", "divider", "warning", "info")
    .required(),
  content: Joi.alternatives().try(Joi.string(), Joi.array().items(Joi.string())).required(),
  order: Joi.number().integer().min(0).required(),
  styleClass: Joi.string().max(50).optional(),
  styles: Joi.object().pattern(Joi.string(), Joi.string()).optional(),
  textStyles: Joi.object({
    bold: Joi.boolean().default(false),
    italic: Joi.boolean().default(false),
    underline: Joi.boolean().default(false),
    color: Joi.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    backgroundColor: Joi.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
  }).optional()
});

// Price rule schema
const priceRuleSchema = Joi.object({
  condition: Joi.string().required(),
  adjustment: Joi.string().regex(/^[+-]?\d+(\.\d+)?%?$/).required(),
  adjustmentType: Joi.string().valid("fixed", "percentage").required()
});

// Stock rule schema
const stockRuleSchema = Joi.object({
  condition: Joi.string().required(),
  stock: Joi.number().integer().min(0).required()
});

// Variant generation schema
const variantGenerationSchema = Joi.object({
  autoGenerate: Joi.boolean().default(true),
  priceStrategy: Joi.string().valid("uniform", "tiered", "custom", "matrix").default("uniform"),
  basePrice: Joi.number().min(0).precision(2),
  priceIncrement: Joi.number().min(0).precision(2),
  priceRules: Joi.array().items(priceRuleSchema),
  priceMatrix: Joi.object().pattern(/./, Joi.object()),
  initialStock: Joi.number().integer().min(0).default(0),
  stockRules: Joi.array().items(stockRuleSchema)
});

// Variant schema
const variantSchema = Joi.object({
  sku: Joi.string().trim().max(50),
  barcode: Joi.string().trim().max(50),
  attributes: Joi.array().items(
    Joi.object({
      attribute: objectId.required(),
      value: Joi.string().trim().required()
    })
  ).min(1).required(),
  price: Joi.object({
    mrp: Joi.number().min(0).precision(2).required(),
    sellingPrice: Joi.number().min(0).precision(2).required(),
    costPrice: Joi.number().min(0).precision(2)
  }).required(),
  inventory: Joi.object({
    stock: Joi.number().integer().min(0).required(),
    lowStockThreshold: Joi.number().integer().min(0).default(5),
    backorder: Joi.boolean().default(false),
    trackInventory: Joi.boolean().default(true)
  }).required(),
  images: Joi.array().items(Joi.string().uri()),
  isActive: Joi.boolean().default(true),
  isPublished: Joi.boolean().default(true)
});

// Base product schema
export const createProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  slug: Joi.string().trim().max(100).regex(/^[a-z0-9-]+$/),
  description: Joi.string().trim().max(2000),
  richDescription: Joi.array().items(contentBlockSchema),
  shortDescription: Joi.string().trim().max(500),
  category: objectId.required(),
  brand: objectId,
  collection_ids: Joi.array().items(objectId),
  tags: Joi.array().items(Joi.string().trim().max(50)),
  thumbnail: Joi.string().uri(),
  images: Joi.array().items(Joi.string().uri()),
  variantAttributes: Joi.array().items(objectId),
  selectedAttributeValues: Joi.object().pattern(
    /^[0-9a-fA-F]{24}$/,
    Joi.array().items(Joi.string().trim().max(100)).min(1)
  ),
  variantGroupBy: objectId,
  variantGeneration: variantGenerationSchema,
  hasVariants: Joi.boolean().default(false),
  variants: Joi.array().items(variantSchema),
  basePrice: Joi.object({
    mrp: Joi.number().min(0).precision(2),
    sellingPrice: Joi.number().min(0).precision(2),
    costPrice: Joi.number().min(0).precision(2)
  }),
  baseInventory: Joi.object({
    stock: Joi.number().integer().min(0),
    lowStockThreshold: Joi.number().integer().min(0).default(5),
    backorder: Joi.boolean().default(false),
    trackInventory: Joi.boolean().default(true)
  }),
  isFreeShipping: Joi.boolean().default(false),
  shippingClass: Joi.string()
    .valid("Standard", "Fragile", "Oversized", "Heavy", "Express", "Cold Storage", "Digital", "Custom")
    .default("Standard"),
  taxable: Joi.boolean().default(true),
  taxCode: Joi.string().trim().max(50),
  seo: Joi.object({
    title: Joi.string().trim().max(100),
    description: Joi.string().trim().max(200),
    keywords: Joi.array().items(Joi.string().trim().max(50))
  }),
  isActive: Joi.boolean().default(false),
  isFeatured: Joi.boolean().default(false),
  isDealOfTheDay: Joi.boolean().default(false),
  dealExpiresAt: Joi.date().greater('now'),
  publishedAt: Joi.date()
});