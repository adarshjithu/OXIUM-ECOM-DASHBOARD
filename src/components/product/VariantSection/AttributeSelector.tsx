// src/components/AddProduct/VariantSection/AttributeSelector.tsx
import React from "react";
import { ChevronDown } from "lucide-react";
import type { Attribute } from "@/layout/types";

interface AttributeSelectorProps {
  availableAttributes: Attribute[];
  selectedAttributes: string[];
  attributeValues: { [key: string]: string[] };
  onAttributeSelect: (attrId: string) => void;
  onAttributeValueSelect: (attrId: string, value: string) => void;
}

const AttributeSelector: React.FC<AttributeSelectorProps> = ({
  availableAttributes,
  selectedAttributes,
  attributeValues,
  onAttributeSelect,
  onAttributeValueSelect,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Select Variant Attributes
        </h3>
        <div className="relative">
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            onChange={(e) => onAttributeSelect(e.target.value)}
            value=""
          >
            <option value="">Select an attribute</option>
            {availableAttributes
              .filter((attr) => !selectedAttributes.includes(attr._id))
              .map((attr) => (
                <option key={attr._id} value={attr._id}>
                  {attr.name}
                </option>
              ))}
          </select>
          <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
      </div>

      {selectedAttributes.map((attrId) => {
        const attribute = availableAttributes.find((a) => a._id === attrId);
        if (!attribute) return null;

        return (
          <div key={attrId} className="space-y-2">
<h4 className="font-medium text-gray-900">{attribute.name}</h4>
<div className="relative">
  <select
    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
    value={attributeValues[attrId]?.[0] || ""}
    onChange={(e) => onAttributeValueSelect(attrId, e.target.value)}
  >
    <option value="" disabled>
      Add values
    </option>
    {attribute.values.map((value) => (
      <option key={value} value={value}>
        {value}
      </option>
    ))}
  </select>
  <ChevronDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
</div>

            <div className="flex flex-wrap gap-2 mt-2">
              {attributeValues[attrId]?.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {value}
                  <button
                    type="button"
                    onClick={() => onAttributeValueSelect(attrId, value)}
                    className="ml-1.5 inline-flex text-blue-400 hover:text-blue-600"
                  >
                    <span className="sr-only">Remove</span>
                    <svg
                      className="h-2 w-2"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 8 8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeWidth="1.5"
                        d="M1 1l6 6m0-6L1 7"
                      />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AttributeSelector;
