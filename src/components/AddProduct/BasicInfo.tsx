"use client";
import React, { useEffect, useState } from "react";
import TiptapEditor from "../product/TiptapEditor";
import Select from "react-select";
import { getProductsMetaData } from "@/api/productApi";

function BasicInfo({
  onNext,
  setFormData,
  formData,
}: {
  onNext: (data: any) => void;
  setFormData: any;
  formData: any;
}) {
  const [collections, setCollections] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getProductsMetaData();
      setCategories(res?.data?.categories || []);
      setBrands(res?.data?.brands || []);
      setCollections(res?.data?.collections || []);
    };
    fetchData();
  }, []);

  const generateSlug = () => {
    if (!formData.name) return;
    const slug = formData.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setFormData({ ...formData, slug });
  };

  const handleNext = () => {
    onNext(formData);
  };

  return (
    <div className="w-full p-6 bg-white rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            value={formData.name || ""}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Enter product name"
            className="w-full border rounded px-3 py-2 border-gray-300"
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block font-medium mb-1">Slug</label>
          <div className="flex">
            <input
              type="text"
              value={formData.slug || ""}
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
              placeholder="product-slug"
              className="w-full border rounded-l px-3 py-2 border-gray-300"
            />
            <button
              type="button"
              onClick={generateSlug}
              className="px-4 bg-gray-200 border border-l-0 border-gray-300 rounded-r hover:bg-gray-300"
            >
              Generate
            </button>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category</label>
          <select
            value={formData.category || ""}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full border rounded px-3 py-2 border-gray-300"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="block font-medium mb-1">Brand</label>
          <select
            value={formData.brand || ""}
            onChange={(e) =>
              setFormData({ ...formData, brand: e.target.value })
            }
            className="w-full border rounded px-3 py-2 border-gray-300"
          >
            <option value="">Select brand</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Short Description */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-1">Short Description</label>
          <textarea
            value={formData.shortDescription || ""}
            onChange={(e) =>
              setFormData({ ...formData, shortDescription: e.target.value })
            }
            placeholder="Brief product description"
            rows={3}
            className="w-full border rounded px-3 py-2 border-gray-300"
          />
        </div>

        {/* Collections Multi-Select */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-1">Collections</label>
          <Select
            isMulti
            options={collections.map((c) => ({
              value: c._id,
              label: c.title,
            }))}
            value={
              (formData.collection_ids || []).map((id: string) => {
                const col = collections.find((c) => c._id === id);
                return col ? { value: col._id, label: col.title } : null;
              }).filter(Boolean) as any
            }
            onChange={(selected) =>
              setFormData({
                ...formData,
                collection_ids: selected.map((s: any) => s.value),
              })
            }
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block font-medium mb-1">Tags</label>
          <input
            type="text"
            value={(formData.tags || []).join(", ")}
            onChange={(e) =>
              setFormData({
                ...formData,
                tags: e.target.value.split(",").map((t) => t.trim()),
              })
            }
            placeholder="tag1, tag2"
            className="w-full border rounded px-3 py-2 border-gray-300"
          />
        </div>

        {/* Product Description */}
        <div className="md:col-span-2">
          <label className="block font-medium mb-1">Product Description</label>
          <TiptapEditor
            content={formData.description || ""}
            onChange={(value: string) =>
              setFormData({ ...formData, description: value })
            }
            placeholder="Write detailed product description..."
            isProductSaved
          />
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleNext}
          className="px-6 py-2 rounded text-white bg-blue-600 hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BasicInfo;
