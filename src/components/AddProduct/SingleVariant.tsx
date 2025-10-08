import { uploadImages } from "@/api/productApi";
import React, { useState, ChangeEvent } from "react";
import toast from "react-hot-toast";

interface VariantAttribute {
  attribute: string;
  value: string;
}

interface Variant {
  sku: string;
  price: {
    mrp?: number;
    sellingPrice?: number;
  };
  inventory: {
    stock?: number;
  };
  attributes: VariantAttribute[];
  images?: string[];
}

interface Props {
  variant: Variant;
  setVariants: any;
}

function SingleVariant({ variant, setVariants }: Props) {
  console.log(variant)
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const previews = selectedImages.map((file) => URL.createObjectURL(file));

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setSelectedImages(files);
  };

  // This will be triggered when clicking the upload button
  const handleUpload = async() => {

    try{

      const formData = new FormData();
      selectedImages.forEach(file => formData.append("images", file));
      
        const res = await uploadImages(formData);
        setVariants((prev: any) => {
          return prev.map((obj: any) => {
            if (obj?.sku == variant.sku) {
              let newVariant = { ...variant };
              newVariant.images = res?.images;
              return newVariant;
            }
            return obj;
          });
        });
    }catch(error){
      toast.error(error as string)
    }
    
  };

  return (
    <div
      className="
        w-full mt-6 rounded-3xl 
        bg-gradient-to-r from-indigo-50 via-purple-50 to-indigo-100 
        p-6 shadow-lg hover:shadow-xl transition-shadow
      "
    >
      <h2 className="mb-4 text-2xl font-semibold text-indigo-900">
        Variant Details
      </h2>

      {/* SKU */}
      <div className="mb-4">
        <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
          SKU
        </label>
        <input
          type="text"
          id="sku"
          value={variant.sku}
          readOnly
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      {/* Attribute values */}
      <div className="mb-4">
        <p className="block text-sm font-medium text-gray-700">Attributes</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {variant.attributes?.map((attr, index) => (
            <span
              key={index}
              className="rounded-full bg-indigo-200 px-3 py-1 text-sm text-indigo-900"
            >
              {attr.value}
            </span>
          ))}
        </div>
      </div>

      {/* Price fields */}
      <div className="mb-4">
        <label htmlFor="mrp" className="block text-sm font-medium text-gray-700">
          MRP
        </label>
        <input
          type="number"
          id="mrp"
          value={variant.price?.mrp ?? ""}
          onChange={(e: any) => {
            setVariants((prev: any) => {
              return prev.map((obj: any) => {
                if (obj?.sku == variant.sku) {
                  let newVariant = { ...variant };
                  newVariant.price.mrp = e.target.value;
                  return newVariant;
                }
                return obj;
              });
            });
          }}
          placeholder="Enter MRP"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="sellingPrice"
          className="block text-sm font-medium text-gray-700"
        >
          Selling Price
        </label>
        <input
          type="number"
          id="sellingPrice"
          value={variant.price?.sellingPrice ?? ""}
          onChange={(e: any) => {
            setVariants((prev: any) => {
              return prev.map((obj: any) => {
                if (obj?.sku == variant.sku) {
                  let newVariant = { ...variant };
                  newVariant.price.sellingPrice = e.target.value;
                  return newVariant;
                }
                return obj;
              });
            });
          }}
          placeholder="Enter Selling Price"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      {/* Stock */}
      <div className="mb-4">
        <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
          Stock
        </label>
        <input
          type="number"
          id="stock"
          value={variant.inventory?.stock ?? ""}
          onChange={(e: any) => {
            setVariants((prev: any) => {
              return prev.map((obj: any) => {
                if (obj?.sku == variant.sku) {
                  let newVariant = { ...variant };
                  newVariant.inventory.stock = e.target.value;
                  return newVariant;
                }
                return obj;
              });
            });
          }}
          placeholder="Enter Stock Quantity"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      {/* Image upload */}
      <div className="mb-4">
        <label htmlFor="images" className="block text-sm font-medium text-gray-700">
          Upload Images
        </label>
        <input
          type="file"
          id="images"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="mt-1 block w-full text-sm text-gray-700 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-white hover:file:bg-indigo-700"
        />

        {/* Preview selected images */}
        {previews.length > 0 && (
          <>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {previews.map((src, index) => (
                <div
                  key={index}
                  className="relative h-28 w-28 overflow-hidden rounded-xl border border-gray-300 shadow-md hover:shadow-lg transition-shadow duration-200"
                >
                  <img
                    src={src}
                    alt={`preview-${index}`}
                    className="h-full w-full object-cover transition-transform duration-200 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            {/* Upload button */}
            <button
              onClick={handleUpload}
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              Upload Images
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default SingleVariant;
