import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { getProductById, getProductsMetaData, updateBasicDetails } from "@/api/productApi";
import Select from "react-select";
import toast from "react-hot-toast";

function EditBasicDetails({ open, setOpen, selectedProduct }: any) {
    const [categories, setCategories] = useState<any>([]);
    const [brands, setBrands] = useState<any>([]);
    const [collections, setCollections] = useState<any>([]);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        shortDescription: "",
        category: "",
        brand: "",
        collection_ids: [] as string[],
        isFreeShipping: false,
        taxable: false,
        seo: {
            title: "",
            description: "",
            keywords: "",
        },
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getProductById(selectedProduct?._id);
                const newFormData = {
                    ...formData,
                    name: res?.data?.name,
                    description: res?.data?.description,
                    shortDescription: res?.data?.shortDescription,
                    isFreeShipping: res?.data?.isFreeShipping,
                    taxable: res?.data?.taxable,
                    category: res?.data?.category,
                    brand: res?.data?.brand,
                    collection_ids: res?.data?.collection_ids,
                    seo: res?.data?.seo,
                };
                setFormData(newFormData);
            } catch (error) {
                toast.error(error as string);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name.startsWith("seo.")) {
            const seoField = name.split(".")[1];
            setFormData((prev) => ({
                ...prev,
                seo: { ...prev.seo, [seoField]: value },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            await updateBasicDetails(selectedProduct?._id, formData);
            toast.success("Product updated successfully");
            setOpen(false)
        } catch (error) {
            toast.error(error as string);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            const res = await getProductsMetaData();
            setCategories(res?.data?.categories || []);
            setBrands(res?.data?.brands || []);
            setCollections(res?.data?.collections || []);
        };
        fetchData();
    }, []);

    return (
        <>
            <Button onClick={() => setOpen(true)}>Edit Basic Details</Button>

            {open && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6 relative">
                        <button
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                            onClick={() => setOpen(false)}
                        >
                            ✕
                        </button>

                        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
                            {/* Name */}
                            <label className="block text-sm font-medium">Name</label>
                            <input
                                className="w-full rounded border p-2"
                                name="name"
                                placeholder="Enter product name"
                                value={formData.name}
                                onChange={handleChange}
                            />

                            {/* Description */}
                            <label className="block text-sm font-medium">Description</label>
                            <input
                                className="w-full rounded border p-2"
                                name="description"
                                placeholder="Enter description"
                                value={formData.description}
                                onChange={handleChange}
                            />

                            {/* Short Description */}
                            <label className="block text-sm font-medium">Short Description</label>
                            <input
                                className="w-full rounded border p-2"
                                name="shortDescription"
                                placeholder="Enter short description"
                                value={formData.shortDescription}
                                onChange={handleChange}
                            />

                            {/* Category */}
                            <label className="block text-sm font-medium">Category</label>
                            <Select
                                options={categories.map((cat: any) => ({
                                    value: cat._id,
                                    label: cat.name,
                                }))}
                                value={
                                    formData.category
                                        ? {
                                              value: formData.category,
                                              label:
                                                  categories.find((cat: any) => cat._id === formData.category)?.name ||
                                                  "",
                                          }
                                        : null
                                }
                                onChange={(option: any) => setFormData((prev) => ({ ...prev, category: option?.value }))}
                                placeholder="Select Category"
                            />

                            {/* Brand */}
                            <label className="block text-sm font-medium">Brand</label>
                            <Select
                                options={brands.map((brand: any) => ({
                                    value: brand._id,
                                    label: brand.name,
                                }))}
                                value={
                                    formData.brand
                                        ? {
                                              value: formData.brand,
                                              label:
                                                  brands.find((brand: any) => brand._id === formData.brand)?.name || "",
                                          }
                                        : null
                                }
                                onChange={(option: any) => setFormData((prev) => ({ ...prev, brand: option?.value }))}
                                placeholder="Select Brand"
                            />

                            {/* Collections */}
                            <label className="block text-sm font-medium">Collections</label>
                            <Select
                                isMulti
                                options={collections.map((col: any) => ({
                                    value: col._id,
                                    label: col.title,
                                }))}
                                value={formData?.collection_ids?.map((id) => {
                                    const col = collections.find((c: any) => c._id === id);
                                    return col ? { value: col._id, label: col.title } : null;
                                })}
                                onChange={(options: any) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        collection_ids: options.map((o: any) => o.value),
                                    }))
                                }
                                placeholder="Select Collections"
                            />

                            {/* Free Shipping */}
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium">Free Shipping</label>
                                <Switch
                                    checked={formData.isFreeShipping}
                                    onCheckedChange={(checked) =>
                                        setFormData((prev) => ({ ...prev, isFreeShipping: checked }))
                                    }
                                />
                            </div>

                            {/* Taxable */}
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium">Taxable</label>
                                <Switch
                                    checked={formData.taxable}
                                    onCheckedChange={(checked) =>
                                        setFormData((prev) => ({ ...prev, taxable: checked }))
                                    }
                                />
                            </div>

                            {/* SEO Section */}
                            <div className="border-t pt-4">
                                <h3 className="text-lg font-semibold mb-2">SEO</h3>

                                <label className="block text-sm font-medium">SEO Title</label>
                                <input
                                    className="w-full rounded border p-2 mt-1"
                                    name="seo.title"
                                    placeholder="SEO Title"
                                    value={formData?.seo?.title}
                                    onChange={handleChange}
                                />

                                <label className="block text-sm font-medium mt-3">SEO Description</label>
                                <input
                                    className="w-full rounded border p-2 mt-1"
                                    name="seo.description"
                                    placeholder="SEO Description"
                                    value={formData?.seo?.description}
                                    onChange={handleChange}
                                />

                                <label className="block text-sm font-medium mt-3">SEO Keywords</label>
                                <input
                                    className="w-full rounded border p-2 mt-1"
                                    name="seo.keywords"
                                    placeholder="SEO Keywords (comma separated)"
                                    value={formData.seo.keywords}
                                    onChange={handleChange}
                                />
                            </div>

                            <Button type="submit" className="w-full">
                                Save Changes
                            </Button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default EditBasicDetails;
