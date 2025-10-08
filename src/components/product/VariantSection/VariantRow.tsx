// src/components/AddProduct/VariantSection/VariantRow.tsx
import React, { useState } from "react";
import { X, ImagePlus } from "lucide-react";
import type { Attribute, Variant } from "@/layout/types";
import AddImages from "./AddImages";

interface VariantRowProps {
    variant: Variant;
    availableAttributes: Attribute[];
    onUpdate: (id: string, field: string, value: any) => void;
    onRemove: (id: string) => void;
    setVariants:any
}

const VariantRow: React.FC<VariantRowProps> = ({ variant, availableAttributes, onUpdate, onRemove,setVariants }) => {

  const [addImageModal,setAddImageModal]= useState(false)
    const getAttributeName = (attrId: string) => {
        const attr = availableAttributes.find((a) => a._id === attrId);
        return attr ? attr.name : attrId;
    };

    return (
        <div className="bg-gray-50 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">SKU</label>
                    <input
                        type="text"
                        value={variant.sku}
                        onChange={(e) => onUpdate(variant.id, "sku", e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">MRP</label>
                    <input
                        type="number"
                        value={variant.price.mrp}
                        onChange={(e) => onUpdate(variant.id, "price.mrp", Number(e.target.value))}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Selling Price</label>
                    <input
                        type="number"
                        value={variant.price.sellingPrice}
                        onChange={(e) => onUpdate(variant.id, "price.sellingPrice", Number(e.target.value))}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Stock</label>
                    <input
                        type="number"
                        value={variant.inventory.stock}
                        onChange={(e) => onUpdate(variant.id, "inventory.stock", Number(e.target.value))}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Attributes</label>
                    <div className="text-sm text-gray-600 space-y-1">
                        {variant.attributes.map((attr) => (
                            <div key={`${variant.id}-${attr.attribute}`}>
                                {getAttributeName(attr.attribute)}: {attr.value}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Add Image Button */}
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Image</label>
                    <button onClick={()=>setAddImageModal(true)} type="button" className="flex items-center px-2 py-1 text-sm border border-gray-300 rounded bg-white hover:bg-gray-100">
                        <ImagePlus className="w-4 h-4 mr-1" /> Add Image
                    </button>
                </div>

                <div className="flex justify-end">
                    <button onClick={() => onRemove(variant.id)} className="p-1 text-red-500 hover:text-red-700">
                        <X className="h-4 w-4" />
                    </button>
                </div>
                {addImageModal&&<AddImages onUpdate={onUpdate} setVariants={setVariants} variant={variant} setAddImageModal={setAddImageModal}/>}
            </div>
        </div>
    );
};

export default VariantRow;
