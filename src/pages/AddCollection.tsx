import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import DescriptionEditor from "@/components/DescriptionEditor";
import { CloudUpload } from "lucide-react";
import { useState } from "react";

function AddCollection() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [keywordInput, setKeywordInput] = useState("");
  const [form, setForm] = useState({
    title: "",
    handle: "",
    description: "",
    metaTitle: "",
    metaDescription: "",
    keywords: [] as string[],
    sortOrder: "",
  });

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "title") {
      setForm((prev) => ({ ...prev, title: value, handle: slugify(value) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSortChange = (value: string) => {
    setForm((prev) => ({ ...prev, sortOrder: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeywordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && keywordInput.trim() !== "") {
      e.preventDefault();
      if (!form.keywords.includes(keywordInput.trim())) {
        setForm((prev) => ({
          ...prev,
          keywords: [...prev.keywords, keywordInput.trim()],
        }));
      }
      setKeywordInput("");
    }
  };

  const removeKeyword = (index: number) => {
    setForm((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    console.log("Saved data:", { ...form, imagePreview });
  };

  const handleCancel = () => {
    console.log("Cancelled");
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin/collections">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="capitalize text-[#845C04] bg-[#FFF9E7] p-2 rounded-sm">
                Collections
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex gap-2">
          <button
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[#0D2C8D] text-white rounded hover:bg-[#0b2579]"
          >
            Save
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-[#F5F5F5] p-4">
        <h2 className="text-base font-semibold mb-6">Main Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Title</p>
            <Input
              name="title"
              placeholder="Enter"
              value={form.title}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Handle</p>
            <Input
              name="handle"
              placeholder="Enter"
              value={form.handle}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Sort order</p>
            <Select value={form.sortOrder} onValueChange={handleSortChange}>
              <SelectTrigger id="sortOrder">
                <SelectValue placeholder="Select sort order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual">Manual</SelectItem>
                <SelectItem value="created-descending">
                  Created Descending
                </SelectItem>
                <SelectItem value="created-ascending">
                  Created Ascending
                </SelectItem>
                <SelectItem value="best-selling">Best Selling</SelectItem>
                <SelectItem value="title-ascending">Title Ascending</SelectItem>
                <SelectItem value="title-descending">
                  Title Descending
                </SelectItem>
                <SelectItem value="price-ascending">Price Ascending</SelectItem>
                <SelectItem value="price-descending">
                  Price Descending
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row gap-y-6 gap-x-4 w-full">
          <div className="w-full md:w-1/2">
            <p className="text-[#09090B] mb-1 text-sm">Description</p>
            <DescriptionEditor
              value={form.description}
              onChange={(val) =>
                setForm((prev) => ({ ...prev, description: val }))
              }
            />
          </div>
          <div className="w-full md:w-1/2">
            <p className="text-[#09090B] mb-1 text-sm">Upload Logo</p>
            <div className="border-dashed border-2 bg-white border-gray-200 rounded-lg flex flex-col items-center justify-center py-8">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-20 h-20 object-cover mb-2 rounded"
                />
              ) : (
                <div className="p-2 border border-[#DBDBDE] mb-2 rounded-md">
                  <CloudUpload color="#484C52" />
                </div>
              )}
              <input
                type="file"
                name="image"
                accept="image/png, image/jpeg"
                onChange={handleImageChange}
                className="hidden"
                id="brand-logo-upload"
              />
              <label
                htmlFor="brand-logo-upload"
                className="cursor-pointer px-4 py-2 text-sm rounded text-[#0D2C8D] font-medium"
              >
                Browse
              </label>
              <div className="text-xs text-[#71717A] mt-1">
                JPG, PNG - Max file size 2MB
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-[#F5F5F5] p-4">
        <h2 className="text-base font-semibold mb-6">SEO Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Meta Title</p>
            <Input
              name="metaTitle"
              placeholder="Enter"
              value={form.metaTitle}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Description</p>
            <Input
              name="metaDescription"
              placeholder="Enter"
              value={form.metaDescription}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Keywords</p>
            <Input
              placeholder="Type and press Enter"
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyDown={handleKeywordKeyDown}
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {form.keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded flex items-center"
                >
                  {keyword}
                  <button
                    type="button"
                    onClick={() => removeKeyword(index)}
                    className="ml-2 text-blue-500 hover:text-blue-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCollection;
