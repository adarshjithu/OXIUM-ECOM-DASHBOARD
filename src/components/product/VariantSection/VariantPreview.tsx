// src/components/AddProduct/VariantSection/VariantPreview.tsx
import React from 'react';
// import { Variant, Attribute } from './types';
import VariantRow from './VariantRow';
import type { Attribute, Variant } from '@/layout/types';

interface VariantPreviewProps {
  variants: Variant[];
  availableAttributes: Attribute[];
  setVariants:any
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
  onUpdateVariant: (id: string, field: string, value: any) => void;
  onRemoveVariant: (id: string) => void;
}

const VariantPreview: React.FC<VariantPreviewProps> = ({
  variants,
  availableAttributes,
  basePrice,
  setVariants,
  baseInventory,
  onUpdateVariant,
  onRemoveVariant
}) => {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Variants Preview ({variants.length})
      </h3>
      
      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-800 mb-2">Base Values</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-blue-700 mb-1">Base Selling Price</label>
            <div className="text-sm">{basePrice.sellingPrice}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-blue-700 mb-1">Base MRP</label>
            <div className="text-sm">{basePrice.mrp}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-blue-700 mb-1">Base Stock</label>
            <div className="text-sm">{baseInventory.stock}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-blue-700 mb-1">Low Stock Threshold</label>
            <div className="text-sm">{baseInventory.lowStockThreshold}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {variants.map((variant) => (
          <VariantRow
            setVariants={setVariants}
            key={variant.id}
            variant={variant}
            availableAttributes={availableAttributes}
            onUpdate={onUpdateVariant}
            onRemove={onRemoveVariant}
          />
        ))}
      </div>
    </div>
  );
};

export default VariantPreview;