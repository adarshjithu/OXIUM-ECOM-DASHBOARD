// src/components/AddProduct.tsx
import React, { useState, useEffect } from "react";
import { ChevronDown, Edit3, Sparkles, X, Plus, Check, AlertCircle, ChevronRight } from "lucide-react";
import TiptapEditor from "../components/product/TiptapEditor.tsx";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { toast } from "react-hot-toast";
import VariantSection from "../components/product/VariantSection/VariantSection.tsx";
import axiosInstance from "@/api/axiosintercepter";

// Types
interface Variant {
    id?: string;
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
        backorder?: boolean;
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
    adjustmentType: "fixed" | "percentage";
}

interface StockRule {
    id: string;
    condition: string;
    stock: number;
}

interface Category {
    _id: string;
    name: string;
}

interface Brand {
    _id: string;
    name: string;
}

interface Collection {
    _id: string;
    title: string;
}

interface ContentBlock {
    type: string;
    content: any;
    order: number;
    styleClass?: string;
    styles?: Record<string, string>;
    textStyles?: {
        bold?: boolean;
        italic?: boolean;
        underline?: boolean;
        color?: string;
        backgroundColor?: string;
    };
}

interface FormData {
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    category: string;
    brand: string;
    collection_ids?: string[];
    tags: string[];
    thumbnail: string;
    variantAttributes: string[];
    selectedAttributeValues: Record<string, string[]>;
    variantGroupBy: string;
    hasVariants: boolean;
    basePrice: {
        mrp: number;
        sellingPrice: number;
        costPrice: number;
    };
    baseInventory: {
        stock: number;
        lowStockThreshold: number;
        backorder: boolean;
        trackInventory: boolean;
    };
    isFreeShipping: boolean;
    shippingClass: string;
    taxable: boolean;
    taxCode: string;
    seo: {
        title: string;
        description: string;
        keywords: string[];
    };
    isActive: boolean;
    isFeatured: boolean;
    isDealOfTheDay: boolean;
    dealExpiresAt: Date | null;
    publishedAt: Date | null;
    images: string[];
    variants: Variant[];
}

// Update the validation schema to fix the conditional validation
const productSchema = yup.object().shape({
    name: yup.string().required("Product name is required"),
    slug: yup
        .string()
        .required("Slug is required")
        .matches(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
    category: yup.string().required("Category is required"),
    thumbnail: yup.string().required("Thumbnail is required"),
    basePrice: yup.object().shape({
        mrp: yup.number().required("MRP is required").min(0),
        sellingPrice: yup.number().required("Selling price is required").min(0),
        costPrice: yup.number().required("Cost price is required").min(0),
    }),
    baseInventory: yup.object().shape({
        stock: yup.number().required("Stock is required").min(0),
        lowStockThreshold: yup.number().required("Low stock threshold is required").min(0),
    }),
    variantGroupBy: yup.string(),
    images: yup.array().of(yup.string()),
    seo: yup.object().shape({
        title: yup.string(),
        description: yup.string(),
        keywords: yup.array().of(yup.string().min(1, "Keyword cannot be empty")),
    }),
    collection_ids: yup.array().of(yup.string()),
    variants: yup.array().when("hasVariants", (hasVariants, schema) => {
        return hasVariants
            ? yup.array().of(
                  yup.object().shape({
                      sku: yup.string().required("SKU is required"),
                      price: yup.object().shape({
                          mrp: yup.number().required("MRP is required").min(0),
                          sellingPrice: yup.number().required("Selling price is required").min(0),
                          costPrice: yup.number().required("Cost price is required").min(0),
                      }),
                      inventory: yup.object().shape({
                          stock: yup.number().required("Stock is required").min(0),
                          lowStockThreshold: yup.number().required("Low stock threshold is required").min(0),
                          trackInventory: yup.boolean().required(),
                      }),
                      attributes: yup
                          .array()
                          .of(
                              yup.object().shape({
                                  attribute: yup.string().required(),
                                  value: yup.string().required(),
                              })
                          )
                          .min(1, "At least one attribute is required"),
                      isActive: yup.boolean().required(),
                      isPublished: yup.boolean().required(),
                  })
              )
            : schema;
    }),
});

const AddProduct: React.FC = () => {
    const [activeTab, setActiveTab] = useState("basic-info");
    const [hasVariants, setHasVariants] = useState(false);
    const [variantMode, setVariantMode] = useState<"manual" | "auto">("manual");
    const [variants, setVariants] = useState<Variant[]>([]);

    console.log(variants,'variantas')
    const [selectedAttributes, setSelectedAttributes] = useState<string[]>([]);
    const [attributeValues, setAttributeValues] = useState<{ [key: string]: string[] }>({});
    const [priceRules, setPriceRules] = useState<PriceRule[]>([]);
    const [stockRules, setStockRules] = useState<StockRule[]>([]);
    const [productImages, setProductImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
    const [thumbnailPreview, setThumbnailPreview] = useState<string>("");
    const [richDescription, setRichDescription] = useState<ContentBlock[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Data for dropdowns
    const [categories, setCategories] = useState<Category[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);
    const [collections, setCollections] = useState<Collection[]>([]);
    const [editorImages, setEditorImages] = useState<string[]>([]);
    const [isProductSaved, setIsProductSaved] = useState(false);
    const [availableAttributes, setAvailableAttributes] = useState<Attribute[]>([]);
    const [shippingClasses] = useState(["Standard", "Fragile", "Oversized", "Heavy", "Express", "Cold Storage", "Digital", "Custom"]);

    // React Hook Form
    const {
        register,
        handleSubmit,
        control,
        setValue,
        watch,
        formState: { errors },
    } = useForm<FormData>({
        resolver: yupResolver(productSchema),
        defaultValues: {
            name: "",
            slug: "",
            description: "",
            shortDescription: "",
            category: "",
            brand: "",
            collection_ids: [],
            tags: [],
            thumbnail: "",
            variantAttributes: [],
            selectedAttributeValues: {},
            variantGroupBy: "",
            hasVariants: false,
            basePrice: {
                mrp: 0,
                sellingPrice: 0,
                costPrice: 0,
            },
            baseInventory: {
                stock: 0,
                lowStockThreshold: 5,
                backorder: false,
                trackInventory: true,
            },
            isFreeShipping: false,
            shippingClass: "Standard",
            taxable: true,
            taxCode: "",
            seo: {
                title: "",
                description: "",
                keywords: [],
            },
            isActive: false,
            isFeatured: false,
            isDealOfTheDay: false,
            dealExpiresAt: null,
            publishedAt: null,
            images: [],
            variants: [],
        },
    });

    const tabs = [
        { id: "basic-info", label: "Basic Info" },
        { id: "pricing-inventory", label: "Pricing & Inventory" },
        { id: "variants", label: "Variants" },
        { id: "media", label: "Media" },
        { id: "seo-tags", label: "SEO & Tags" },
    ];

    // Fetch initial data
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const [categoriesRes, brandsRes, collectionsRes, attributesRes] = await Promise.all([
                    axios.get("http://localhost:5000/api/v1/categories"),
                    axios.get("http://localhost:5000/api/v1/brands"),
                    axios.get("http://localhost:5000/api/v1/collections"),
                    axios.get("http://localhost:5000/api/v1/product/attributes?isVariantAttribute=true"),
                ]);


                
                setCategories(categoriesRes.data.data);
                setBrands(brandsRes.data.data);
                setCollections(collectionsRes.data.data.docs);
                setAvailableAttributes(attributesRes.data.data);
            } catch (error) {
                toast.error("Failed to load initial data");
                console.error(error);
            }
        };

        fetchInitialData();
    }, []);

    // Handle image uploads
    const handleImageUpload = async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await axios.post("http://localhost:5000/api/v1/images/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data.url;
        } catch (error) {
            console.error("Image upload failed:", error);
            toast.error("Failed to upload image");
            throw error;
        }
    };

    // Handle thumbnail change
    const handleThumbnailChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setThumbnailFile(file);
            setThumbnailPreview(URL.createObjectURL(file));

            try {
                const imageUrl = await handleImageUpload(file);
               
                setValue("thumbnail", imageUrl);
            } catch (error) {
                console.error("Thumbnail upload failed:", error);
            }
        }
    };

    // Handle product images change
    const handleProductImagesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setProductImages([...productImages, ...files]);

            // Create previews
            const newPreviews = files.map((file) => URL.createObjectURL(file));
            setImagePreviews([...imagePreviews, ...newPreviews]);

            // Upload images
            try {
                const uploadPromises = files.map((file) => handleImageUpload(file));
                const urls = await Promise.all(uploadPromises);
                setValue("images", [...watch("images"), ...urls]);
            } catch (error) {
                console.error("Product images upload failed:", error);
            }
        }
    };

    // Handle variant changes
    const updateVariant = (id: string, field: string, value: any) => {
        const updatedVariants = variants.map((variant) => {
            if (variant.id === id) {
                if (field.includes(".")) {
                    const [parent, child] = field.split(".");
                    return {
                        ...variant,
                        [parent]: {
                            ...variant[parent as keyof Variant],
                            [child]: value,
                        },
                    };
                }
                return { ...variant, [field]: value };
            }
            return variant;
        });

        setVariants(updatedVariants);
        setValue("variants", updatedVariants);
    };

    // Add/remove price rules
    const addPriceRule = () => {
        const newRule: PriceRule = {
            id: `price-rule-${Date.now()}`,
            condition: "",
            adjustment: "",
            adjustmentType: "fixed",
        };
        setPriceRules([...priceRules, newRule]);
    };

    const removePriceRule = (id: string) => {
        setPriceRules(priceRules.filter((rule) => rule.id !== id));
    };

    // Add/remove stock rules
    const addStockRule = () => {
        const newRule: StockRule = {
            id: `stock-rule-${Date.now()}`,
            condition: "",
            stock: 0,
        };
        setStockRules([...stockRules, newRule]);
    };

    const removeStockRule = (id: string) => {
        setStockRules(stockRules.filter((rule) => rule.id !== id));
    };

    // Remove product image
    const removeProductImage = (index: number) => {
        const newImages = [...productImages];
        const newPreviews = [...imagePreviews];
        const newUrls = [...watch("images")];

        newImages.splice(index, 1);
        newPreviews.splice(index, 1);
        newUrls.splice(index, 1);

        setProductImages(newImages);
        setImagePreviews(newPreviews);
        setValue("images", newUrls);
    };

    // Form submission
    const onSubmit = async (data: FormData) => {

        console.log(data,'asdaffad')
        setIsLoading(true);
        console.log("Form data:", data);
        console.log("Errors:", errors);

        try {
            // Upload thumbnail if new one was selected
            let thumbnailUrl = data.thumbnail;
            if (thumbnailFile && !thumbnailUrl.startsWith("http")) {
                thumbnailUrl = await handleImageUpload(thumbnailFile);
                setValue("thumbnail", thumbnailUrl);
            }

            // Upload product images
            const productImageUrls = [...data.images];
            if (productImages.length > 0) {
                const newUrls = await Promise.all(
                    productImages.map((file) => {
                        if (file instanceof File) {
                            return handleImageUpload(file);
                        }
                        return file;
                    })
                );
                productImageUrls.push(...newUrls);
            }

            // Prepare final data
            const productData = {
                ...data,
                thumbnail: thumbnailUrl,
                images: productImageUrls,
                variants: hasVariants
                    ? variants.map((v) => {
                          const { id, ...rest } = v;
                          return rest;
                      })
                    : [],
                richDescription,
                variantAttributes: selectedAttributes,
                selectedAttributeValues: attributeValues,
                variantGeneration:
                    variantMode === "auto"
                        ? {
                              autoGenerate: true,
                              priceStrategy: "uniform",
                              basePrice: data.basePrice.sellingPrice,
                              priceRules,
                              initialStock: data.baseInventory.stock,
                              stockRules,
                          }
                        : undefined,
            };

            console.log("Submitting product data:", JSON.stringify(productData, null, 2));

            // Submit to backend
            const response = await axios.post("http://localhost:5000/api/v1/admin/products", productData);
            console.log("Product created:", response.data);

            // Confirm image usage with backend
            // await axios.post("http://localhost:5000/api/v1/images/confirm", {
            //     urls: [...productImageUrls, thumbnailUrl, ...editorImages],
            // });

            setIsProductSaved(true);
            toast.success("Product created successfully!");
        } catch (error: any) {
            console.error("Error creating product:", error);
            toast.error(error.response?.data?.message || "Failed to create product");
        } finally {
            setIsLoading(false);
        }
    };

    // Generate slug from name
    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
    };

    // Watch for name changes to auto-generate slug
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "name" && value.name && !value.slug) {
                setValue("slug", generateSlug(value.name));
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, setValue]);

    // Render Basic Info tab



    console.log(errors,'errors')
    const renderBasicInfo = () => (
        <div className="space-y-2 border-t border-[#cdcdcd]">
            <div className="mt-3">
                <h2 className="text-[16px] font-[500] text-[#18181B] mb-6">Basic Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Product name</label>
                        <input
                            type="text"
                            {...register("name")}
                            placeholder="Enter product name"
                            className={`w-full px-3 py-2 border ${
                                errors.name ? "border-red-500" : "border-gray-300"
                            } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Slug</label>
                        <div className="flex">
                            <input
                                type="text"
                                {...register("slug")}
                                placeholder="product-slug"
                                className={`w-full px-3 py-2 border ${
                                    errors.slug ? "border-red-500" : "border-gray-300"
                                } rounded-l-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                            />
                            <button
                                type="button"
                                onClick={() => setValue("slug", generateSlug(watch("name")))}
                                className="px-3 py-2 bg-gray-200 text-gray-700 rounded-r-md hover:bg-gray-300"
                            >
                                Generate
                            </button>
                        </div>
                        {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Category</label>
                        <div className="relative">
                            <select
                                {...register("category")}
                                className={`w-full px-3 py-2 border ${
                                    errors.category ? "border-red-500" : "border-gray-300"
                                } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none`}
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                        </div>
                        {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Brand</label>
                        <div className="relative">
                            <select
                                {...register("brand")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                            >
                                <option value="">Select brand</option>
                                {brands.map((brand) => (
                                    <option key={brand._id} value={brand._id}>
                                        {brand.name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Short Description</label>
                        <textarea
                            {...register("shortDescription")}
                            placeholder="Brief product description"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                        />
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Collections</label>
                        <div className="relative">
                            <Controller
                                name="collection_ids"
                                control={control}
                                render={({ field }) => (
                                    <select
                                        value={field.value || []}
                                        onChange={(e) => {
                                            const options = Array.from(e.target.selectedOptions, (option) => option.value);
                                            field.onChange(options);
                                        }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                                    >
                                        {collections.map((collection) => (
                                            <option key={collection._id} value={collection._id}>
                                                {collection.title}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            />
                            <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <label className="block text-[14px] font-[400] text-[#353535] mb-2">Product description</label>
                    <Controller
                        name="description"
                        control={control}
                        render={({ field }) => (
                            <TiptapEditor
                                content={field.value}
                                onChange={(content) => {
                                    field.onChange(content);
                                    setValue("description", content);
                                }}
                                onImagesChange={setEditorImages}
                                isProductSaved={isProductSaved}
                                placeholder="Enter detailed description"
                            />
                        )}
                    />
                </div>
                <div className="mt-6">
                    <label className="block text-[14px] font-[400] text-[#353535] mb-2">Tags</label>
                    <Controller
                        name="tags"
                        control={control}
                        render={({ field }) => (
                            <input
                                type="text"
                                value={field.value?.join(", ") || ""}
                                onChange={(e) => {
                                    const tags = e.target.value.split(",").map((tag) => tag.trim());
                                    field.onChange(tags.filter((tag) => tag.length > 0));
                                }}
                                placeholder="Enter tags separated by commas"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        )}
                    />
                </div>
            </div>
        </div>
    );

    // Render Pricing & Inventory tab
    const renderPricingInventory = () => (
        <div className="space-y-8 border-t border-[#cdcdcd]">
            <div className="mt-3">
                <h2 className="text-[16px] font-[500] text-[#18181B] mb-6">Pricing & Inventory</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">MRP</label>
                        <input
                            type="number"
                            {...register("basePrice.mrp")}
                            placeholder="0.00"
                            className={`w-full px-3 py-2 border ${
                                errors.basePrice?.mrp ? "border-red-500" : "border-gray-300"
                            } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.basePrice?.mrp && <p className="mt-1 text-sm text-red-600">{errors.basePrice.mrp.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Selling Price</label>
                        <input
                            type="number"
                            {...register("basePrice.sellingPrice")}
                            placeholder="0.00"
                            className={`w-full px-3 py-2 border ${
                                errors.basePrice?.sellingPrice ? "border-red-500" : "border-gray-300"
                            } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.basePrice?.sellingPrice && <p className="mt-1 text-sm text-red-600">{errors.basePrice.sellingPrice.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Cost Price</label>
                        <input
                            type="number"
                            {...register("basePrice.costPrice")}
                            placeholder="0.00"
                            className={`w-full px-3 py-2 border ${
                                errors.basePrice?.costPrice ? "border-red-500" : "border-gray-300"
                            } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.basePrice?.costPrice && <p className="mt-1 text-sm text-red-600">{errors.basePrice.costPrice.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Stock Quantity</label>
                        <input
                            type="number"
                            {...register("baseInventory.stock")}
                            placeholder="0"
                            className={`w-full px-3 py-2 border ${
                                errors.baseInventory?.stock ? "border-red-500" : "border-gray-300"
                            } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.baseInventory?.stock && <p className="mt-1 text-sm text-red-600">{errors.baseInventory.stock.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Low Stock Threshold</label>
                        <input
                            type="number"
                            {...register("baseInventory.lowStockThreshold")}
                            placeholder="5"
                            className={`w-full px-3 py-2 border ${
                                errors.baseInventory?.lowStockThreshold ? "border-red-500" : "border-gray-300"
                            } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.baseInventory?.lowStockThreshold && (
                            <p className="mt-1 text-sm text-red-600">{errors.baseInventory.lowStockThreshold.message}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Shipping Class</label>
                        <div className="relative">
                            <select
                                {...register("shippingClass")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                            >
                                {shippingClasses.map((sc) => (
                                    <option key={sc} value={sc}>
                                        {sc}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex space-x-8">
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            {...register("isFreeShipping")}
                            className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        />
                        <span className="ml-2 text-sm text-gray-700">Free shipping</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            {...register("taxable")}
                            className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        />
                        <span className="ml-2 text-sm text-gray-700">Taxable</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            {...register("isFeatured")}
                            className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        />
                        <span className="ml-2 text-sm text-gray-700">Featured Product</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            {...register("isDealOfTheDay")}
                            className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        />
                        <span className="ml-2 text-sm text-gray-700">Deal of the Day</span>
                    </label>
                </div>
                {watch("isDealOfTheDay") && (
                    <div className="mt-4">
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Deal Expires At</label>
                        <Controller
                            name="dealExpiresAt"
                            control={control}
                            render={({ field }) => (
                                <input
                                    type="datetime-local"
                                    value={field.value ? field.value.toISOString().slice(0, 16) : ""}
                                    onChange={(e) => {
                                        field.onChange(e.target.value ? new Date(e.target.value) : null);
                                    }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            )}
                        />
                    </div>
                )}
            </div>
        </div>
    );

    // Render Variants tab
    const renderVariants = () => (
        <div className="space-y-8 border-t border-[#cdcdcd]">
            <div className="mt-3">
                <h2 className="text-[16px] font-[500] text-[#18181B] mb-6">Variants</h2>
                <label className="flex items-center mb-6">
                    <input
                        type="checkbox"
                        className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        checked={hasVariants}
                        onChange={(e) => {
                            setHasVariants(e.target.checked);
                            setValue("hasVariants", e.target.checked);
                            if (!e.target.checked) {
                                setVariants([]);
                                setValue("variants", []);
                            }
                        }}
                    />
                    <span className="ml-2 text-sm text-gray-700">This product has variants</span>
                </label>

                {hasVariants && (
                    <VariantSection
                        hasVariants={hasVariants}
                        variantMode={variantMode}
                        variants={variants}
                        setVariants={setVariants}
                        availableAttributes={availableAttributes}
                        selectedAttributes={selectedAttributes}
                        attributeValues={attributeValues}
                        basePrice={watch("basePrice")}
                        baseInventory={watch("baseInventory")}
                        priceRules={priceRules}
                        stockRules={stockRules}
                        onSetHasVariants={setHasVariants}
                        onSetVariantMode={setVariantMode}
                        onSetSelectedAttributes={setSelectedAttributes}
                        onSetAttributeValues={setAttributeValues}
                        onSetVariants={(newVariants) => {
                            setVariants(newVariants);
                            setValue("variants", newVariants);
                        }}
                        onUpdateVariant={updateVariant}
                        onRemoveVariant={(id) => {
                            const newVariants = variants.filter((v) => v.id !== id);
                            setVariants(newVariants);
                            setValue("variants", newVariants);
                        }}
                        onAddPriceRule={addPriceRule}
                        onRemovePriceRule={removePriceRule}
                        onUpdatePriceRule={(id, field, value) => setPriceRules(priceRules.map((r) => (r.id === id ? { ...r, [field]: value } : r)))}
                        onAddStockRule={addStockRule}
                        onRemoveStockRule={removeStockRule}
                        onUpdateStockRule={(id, field, value) => setStockRules(stockRules.map((r) => (r.id === id ? { ...r, [field]: value } : r)))}
                    />
                )}
            </div>
        </div>
    );

    // Render Media tab
    const renderMedia = () => (
        <div className="space-y-8 border-t border-[#cdcdcd]">
            <div className="mt-3">
                <h2 className="text-[16px] font-[500] text-[#18181B] mb-6">Product Media</h2>
                <div className="space-y-6">
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Thumbnail</label>
                        <div className="flex items-center space-x-4">
                            {thumbnailPreview ? (
                                <img src={thumbnailPreview} alt="Thumbnail preview" className="w-20 h-20 object-cover rounded-md" />
                            ) : (
                                <div className="w-20 h-20 bg-gray-100 rounded-md flex items-center justify-center">
                                    <span className="text-gray-400">No thumbnail</span>
                                </div>
                            )}
                            <div>
                                <label className="inline-block px-4 py-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200">
                                    <span>Upload Thumbnail</span>
                                    <input type="file" accept="image/*" onChange={handleThumbnailChange} className="hidden" />
                                </label>
                            </div>
                        </div>
                        {errors.thumbnail && <p className="mt-1 text-sm text-red-600">{errors.thumbnail.message}</p>}
                        <input type="text" {...register("thumbnail")} className="hidden" />
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <label className="block text-[14px] font-[400] text-[#353535]">Product Images</label>
                            <label className="inline-block px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 cursor-pointer">
                                Add Images
                                <input type="file" accept="image/*" multiple onChange={handleProductImagesChange} className="hidden" />
                            </label>
                        </div>
                        {errors.images && <p className="mt-1 text-sm text-red-600">{errors.images.message}</p>}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {imagePreviews.map((preview, index) => (
                                <div key={index} className="relative group">
                                    <img src={preview} alt={`Product image ${index + 1}`} className="w-full h-32 object-cover rounded-md" />
                                    <button
                                        type="button"
                                        onClick={() => removeProductImage(index)}
                                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    // Render SEO & Tags tab
    const renderSEOTags = () => (
        <div className="space-y-8 border-t border-[#cdcdcd]">
            <div className="mt-3">
                <h2 className="text-[16px] font-[500] text-[#18181B] mb-6">SEO & Tags</h2>
                <div className="space-y-6">
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Meta Title</label>
                        <input
                            type="text"
                            {...register("seo.title")}
                            placeholder="Enter meta title"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Meta Description</label>
                        <textarea
                            {...register("seo.description")}
                            placeholder="Enter meta description"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                        />
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">SEO Keywords</label>
                        <Controller
                            name="seo.keywords"
                            control={control}
                            render={({ field }) => (
                                <input
                                    type="text"
                                    value={field.value?.join(", ") || ""}
                                    onChange={(e) => {
                                        const keywords = e.target.value
                                            .split(",")
                                            .map((k) => k.trim())
                                            .filter((k) => k.length > 0);
                                        field.onChange(keywords);
                                    }}
                                    placeholder="Enter keywords separated by commas"
                                    className={`w-full px-3 py-2 border ${
                                        errors.seo?.keywords ? "border-red-500" : "border-gray-300"
                                    } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                                />
                            )}
                        />
                        {errors.seo?.keywords && <p className="mt-1 text-sm text-red-600">{errors.seo.keywords.message}</p>}
                    </div>
                    <div>
                        <label className="block text-[14px] font-[400] text-[#353535] mb-2">Tax Code</label>
                        <input
                            type="text"
                            {...register("taxCode")}
                            placeholder="Enter tax code"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                {...register("isActive")}
                                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            />
                            <span className="ml-2 text-sm text-gray-700">Active Product</span>
                        </label>
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                checked={!!watch("publishedAt")}
                                onChange={(e) => {
                                    setValue("publishedAt", e.target.checked ? new Date() : null);
                                }}
                                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            />
                            <span className="ml-2 text-sm text-gray-700">Published</span>
                        </label>
                    </div>
                    {watch("publishedAt") && (
                        <div>
                            <label className="block text-[14px] font-[400] text-[#353535] mb-2">Publish Date</label>
                            <Controller
                                name="publishedAt"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        type="datetime-local"
                                        value={field.value ? field.value.toISOString().slice(0, 16) : ""}
                                        onChange={(e) => {
                                            field.onChange(e.target.value ? new Date(e.target.value) : null);
                                        }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                )}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="bg-white px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-[14px] font-[400] text-[#4E575C]">
                        <span>Home</span>
                        <span>
                            <ChevronRight className="h-5 w-5 text-[#4E575C]" />
                        </span>
                        <span>Products</span>
                        <span>
                            <ChevronRight className="h-5 w-5 text-[#4E575C]" />
                        </span>
                        <span className="text-[#845C04] bg-[#FFF9E7] px-2 py-1">Add Product</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <button
                            type="button"
                            className="px-4 py-2 text-[14px] font-[500] text-[#18181B] border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            onClick={handleSubmit(onSubmit)}
                            disabled={isLoading}
                            className="px-4 py-2 bg-[#0D2C8D] text-white rounded-md border-[#2948AA] hover:bg-[#0D2C8D] disabled:bg-blue-400"
                        >
                            {isLoading ? "Saving..." : "Save"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="bg-[#FAFAFA] px-6 rounded-[6px] w-auto py-2">
                <div className="flex space-x-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-2 px-3 font-[400] text-[14px] ${
                                activeTab === tab.id ? "bg-[#0D2C8D] rounded-sm text-white" : "text-[#535B68] hover:bg-[#efefef]"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="px-6 py-8">
                    <div className="max-w-6xl mx-auto">
                        {activeTab === "basic-info" && renderBasicInfo()}
                        {activeTab === "pricing-inventory" && renderPricingInventory()}
                        {activeTab === "variants" && renderVariants()}
                        {activeTab === "media" && renderMedia()}
                        {activeTab === "seo-tags" && renderSEOTags()}
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;
