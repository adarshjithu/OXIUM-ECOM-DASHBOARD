"use client";

import React from "react";

const shippingClasses = [
  "Standard",
  "Fragile",
  "Oversized",
  "Heavy",
  "Express",
  "Cold Storage",
  "Digital",
  "Custom",
];

export default function PriceAndInventory({ formData, setFormData, onNext }: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;

    // Price fields
    if (["mrp", "sellingPrice", "costPrice"].includes(name)) {
      setFormData({
        ...formData,
        basePrice: {
          ...formData.basePrice,
          [name]: value,
        },
      });
    } 
    // Inventory fields
    else if (["stock", "lowStockThreshold", "backOrder", "trackInventory"].includes(name)) {
      setFormData({
        ...formData,
        baseInventory: {
          ...formData.baseInventory,
          [name]: type === "checkbox" ? checked : value,
        },
      });
    } 
    // Checkbox fields
    else if (["isFreeShipping", "isDealOfTheDay", "isFeatured", "taxable"].includes(name)) {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } 
    // Shipping class
    else if (name === "shippingClass") {
      setFormData({
        ...formData,
        shippingClass: value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold mb-4">Pricing & Inventory</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* MRP */}
        <div>
          <label className="block text-sm font-medium mb-1">MRP</label>
          <input
            type="number"
            name="mrp"
            value={formData.basePrice.mrp}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Selling Price */}
        <div>
          <label className="block text-sm font-medium mb-1">Selling Price</label>
          <input
            type="number"
            name="sellingPrice"
            value={formData.basePrice.sellingPrice}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Cost Price */}
        <div>
          <label className="block text-sm font-medium mb-1">Cost Price</label>
          <input
            type="number"
            name="costPrice"
            value={formData.basePrice.costPrice}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Stock Quantity */}
        <div>
          <label className="block text-sm font-medium mb-1">Stock Quantity</label>
          <input
            type="number"
            name="stock"
            value={formData.baseInventory.stock}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Low Stock Threshold */}
        <div>
          <label className="block text-sm font-medium mb-1">Low Stock Threshold</label>
          <input
            type="number"
            name="lowStockThreshold"
            value={formData.baseInventory.lowStockThreshold}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Shipping Class */}
        <div>
          <label className="block text-sm font-medium mb-1">Shipping Class</label>
          <select
            name="shippingClass"
            value={formData.shippingClass}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            {shippingClasses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Checkboxes */}
      <div className="flex flex-wrap gap-6 mt-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isFreeShipping"
            checked={formData.isFreeShipping}
            onChange={handleChange}
          />
          Free shipping
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="taxable"
            checked={formData.taxable}
            onChange={handleChange}
          />
          Taxable
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
          />
          Featured Product
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isDealOfTheDay"
            checked={formData.isDealOfTheDay}
            onChange={handleChange}
          />
          Deal of the Day
        </label>
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="submit"
          className="px-6 py-2 rounded text-white bg-blue-600 hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </form>
  );
}
