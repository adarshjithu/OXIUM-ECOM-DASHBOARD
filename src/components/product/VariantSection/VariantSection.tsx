// src/components/AddProduct/VariantSection/VariantSection.tsx
import React, { useState } from 'react';
import { Edit3, Sparkles } from 'lucide-react';
import AttributeSelector from './AttributeSelector';
import VariantPreview from './VariantPreview';
import type { Attribute, PriceRule, StockRule, Variant } from '@/layout/types';

interface VariantSectionProps {
  hasVariants: boolean;
  variantMode: 'manual' | 'auto';
  variants: Variant[];
  availableAttributes: Attribute[];
  selectedAttributes: string[];
  attributeValues: { [key: string]: string[] };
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
  priceRules: PriceRule[];
  stockRules: StockRule[];
  onSetHasVariants: (hasVariants: boolean) => void;
  onSetVariantMode: (mode: 'manual' | 'auto') => void;
  onSetSelectedAttributes: (attrs: string[]) => void;
  onSetAttributeValues: (values: { [key: string]: string[] }) => void;
  onSetVariants: (variants: Variant[]) => void;
  setVariants:any
  onUpdateVariant: (id: string, field: string, value: any) => void;
  onRemoveVariant: (id: string) => void;
  onAddPriceRule: () => void;
  onRemovePriceRule: (id: string) => void;
  onUpdatePriceRule: (id: string, field: string, value: any) => void;
  onAddStockRule: () => void;
  onRemoveStockRule: (id: string) => void;
  onUpdateStockRule: (id: string, field: string, value: any) => void;
}

const VariantSection: React.FC<VariantSectionProps> = ({
  hasVariants,
  variantMode,
  setVariants,
  variants,
  availableAttributes,
  selectedAttributes,
  attributeValues,
  basePrice,
  baseInventory,
  priceRules,
  stockRules,
  onSetHasVariants,
  onSetVariantMode,
  onSetSelectedAttributes,
  onSetAttributeValues,
  onSetVariants,
  onUpdateVariant,
  onRemoveVariant,
  onAddPriceRule,
  onRemovePriceRule,
  onUpdatePriceRule,
  onAddStockRule,
  onRemoveStockRule,
  onUpdateStockRule
}) => {
  const handleAttributeSelect = (attrId: string) => {
    if (!attrId) return;
    if (!selectedAttributes.includes(attrId)) {
      onSetSelectedAttributes([...selectedAttributes, attrId]);
      onSetAttributeValues({
        ...attributeValues,
        [attrId]: []
      });
    }
  };

const handleAttributeValueSelect = (attrId: string, value: string) => {
  const currentValues = attributeValues[attrId] || [];
  const newValues = currentValues.includes(value)
    ? currentValues.filter(v => v !== value)
    : [...currentValues, value];

  const updatedAttributeValues = {
    ...attributeValues,
    [attrId]: newValues
  };

  onSetAttributeValues(updatedAttributeValues);

  // Auto-generate variants
  const combinations = generateCombinationsFromValues(updatedAttributeValues);
  const newVariants = combinations.map((combo, index) => ({
    id: `variant-${Date.now()}-${index}`, // Ensure id is always a string, not undefined
    sku: `PRD-${index + 1}`,
    price: { ...basePrice },
    inventory: { ...baseInventory },
    images: [],
    attributes: Object.entries(combo).map(([attrId, value]) => ({
      attribute: attrId,
      value: value as string
    })),
    isActive: true,
    isPublished: true
  }));

  onSetVariants(newVariants);
};


const generateCombinationsFromValues = (
  values: { [key: string]: string[] }
): { [key: string]: string }[] => {
  const combinations: { [key: string]: string }[] = [];
  const attributes = selectedAttributes.filter(attr => values[attr]?.length > 0);

  if (attributes.length === 0) return combinations;

  const generate = (index: number, current: { [key: string]: string }) => {
    if (index === attributes.length) {
      combinations.push({ ...current });
      return;
    }

    const attr = attributes[index];
    values[attr].forEach(value => {
      current[attr] = value;
      generate(index + 1, current);
    });
  };

  generate(0, {});
  return combinations;
};

  return (
    <div className="space-y-8">
      <div>
        {hasVariants && (
          <>
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Variant Creation Mode</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    variantMode === 'manual' 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => onSetVariantMode('manual')}
                >
                  <div className="flex items-center space-x-3">
                    <Edit3 className="h-5 w-5 text-gray-600" />
                    <div>
                      <h4 className="font-medium text-gray-900">Manual Creation</h4>
                      <p className="text-sm text-gray-600">Create and manage variants manually with full control</p>
                    </div>
                  </div>
                </div>
                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    variantMode === 'auto' 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => onSetVariantMode('auto')}
                >
                  <div className="flex items-center space-x-3">
                    <Sparkles className="h-5 w-5 text-gray-600" />
                    <div>
                      <h4 className="font-medium text-gray-900">Auto Generation</h4>
                      <p className="text-sm text-gray-600">Automatically generate variants with rules</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {variantMode === 'manual' && (
              <>
                <AttributeSelector
                  availableAttributes={availableAttributes}
                  selectedAttributes={selectedAttributes}
                  attributeValues={attributeValues}
                  onAttributeSelect={handleAttributeSelect}
                  onAttributeValueSelect={handleAttributeValueSelect}
                />

                {variants.length > 0 && (
                  <VariantPreview
                  setVariants={setVariants}
                    variants={variants}
                    availableAttributes={availableAttributes}
                    basePrice={basePrice}
                    baseInventory={baseInventory}
                    onUpdateVariant={onUpdateVariant}
                    onRemoveVariant={onRemoveVariant}
                  />
                )}
              </>
            )}

            {variantMode === 'auto' && (
              <div className="bg-gray-50 p-6 rounded-lg">
                {/* Auto generation settings would go here */}
                <p className="text-gray-600">Auto generation settings would be implemented here</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default VariantSection;