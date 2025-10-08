import { getProductAttributes } from "@/api/productApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import SelectedAttributesList from "./SelectedAttributesList";
import MultipleVariants from "./MultipleVariants";

function VariantsList({ variants, setVariants, hasVariants, setHasVariants,setVariantAttributes ,variantAttributes,formData,setFormData}: any) {
  const [attributes, setAttributes] = useState<any[]>([]);
  const [selectedAttributes, setSelectedAttributes] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProductAttributes();
        setAttributes(res?.data || []);
      } catch (error: any) {
        toast.error(error?.message || "Something went wrong");
      }
    };

    fetchData();
  }, []);

  const handleChange = (e: any) => {
    const attributesId = e.target.value;
    const attributesObj = attributes.find(
      (obj: any) => obj?._id.toString() === attributesId
    );
    if (attributesObj) {
      setSelectedAttributes([...selectedAttributes, attributesObj]);
      
    }

    setVariantAttributes([...variantAttributes,attributesObj?._id])
  };

  return (
    <div className="p-6 w-full">
      <h2 className="text-xl font-bold mb-3 text-gray-800">
        Product Variants
      </h2>

      {/* ✅ Checkbox to toggle variants */}
      <div className="flex items-center gap-2 mb-4">
        <input
          type="checkbox"
          id="hasVariants"
          checked={formData?.hasVariants}
          onChange={(e) => setFormData({...formData,hasVariants:e.target.checked})}
          className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
        />
        <label
          htmlFor="hasVariants"
          className="text-gray-700 text-sm font-medium"
        >
          This product has variants
        </label>
      </div>

      {/* ✅ Only show when hasVariants is true */}
      {formData?.hasVariants && (
        <div className="relative w-full">
          <select
            onChange={handleChange}
            className="w-full appearance-none px-4 py-3 pr-10 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600"
          >
            <option value="">Select an attribute</option>
            {attributes?.map((obj: any) => (
              <option
                key={obj?._id}
                value={obj?._id}
                className="text-gray-700 dark:text-gray-200"
              >
                {obj.name}
              </option>
            ))}
          </select>

          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            ▼
          </span>

          <SelectedAttributesList
            selectedAttributes={selectedAttributes}
            setSelectedAttributes={setSelectedAttributes}
          />
          <MultipleVariants variants={variants} setVariants={setVariants} />
        </div>
      )}
    </div>
  );
}

export default VariantsList;
