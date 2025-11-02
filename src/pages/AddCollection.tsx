'use client';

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
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/api/uploadApi";
import { useCollectionService } from "@/store/useCollection";
import { useLocation, useNavigate } from "react-router";

// ... keep imports the same

function AddCollection() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [keywordInput, setKeywordInput] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const navigate = useNavigate();
  const location = useLocation();
  const collectionId = location.state || null;
  const isEditMode = !!collectionId;

  const { useGetCollectionById, useCreateCollection, useEditCollection } =
    useCollectionService();
  const { mutateAsync: createCollection } = useCreateCollection();
  const { data: existingCollection, isLoading } =
    useGetCollectionById(collectionId);
  const { mutateAsync: editCollection } = useEditCollection();

  const [form, setForm] = useState({
    title: "",
    handle: "",
    description: "",
    metaTitle: "",
    metaDescription: "",
    keywords: [] as string[],
    sort_order: "created_ascending",
  });

  useEffect(() => {
    if (isEditMode && existingCollection) {
      setForm({
        title: existingCollection.data.title || "",
        handle: existingCollection.data.handle || "",
        description: existingCollection.data.description || "",
        metaTitle: existingCollection.data.seo?.title || "",
        metaDescription: existingCollection.data.seo?.description || "",
        keywords: existingCollection.data.seo?.keywords || [],
        sort_order: existingCollection.data.sort_order || "",
      });
      if (existingCollection.data.image) {
        setImagePreview(existingCollection.data.image.src);
      }
    }
  }, [existingCollection, isEditMode]);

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
    setForm((prev) => ({ ...prev, sort_order: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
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

  // Validation now includes sort_order
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.handle.trim()) newErrors.handle = "Handle is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.sort_order) newErrors.sort_order = "Sort Order is required";
    if (!imageFile && !imagePreview) newErrors.image = "Image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    let image;
    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);
      image = await uploadImage(formData);
    }

    const reqData = {
      title: form.title,
      handle: form.handle,
      description: form.description,
      collection_type: "custom",
      sort_order: form.sort_order,
      image: { src: image || imagePreview, alt: form.handle },
      seo: form.metaTitle || form.metaDescription || form.keywords.length
        ? {
            title: form.metaTitle,
            description: form.metaDescription,
            keywords: form.keywords,
          }
        : undefined,
    };

    let response;
    if (isEditMode) {
      response = await editCollection({ id: collectionId, data: reqData });
    } else {
      response = await createCollection(reqData);
    }

    if (response.success) {
      navigate("/admin/collections");
      setForm({
        title: "",
        handle: "",
        description: "",
        metaTitle: "",
        metaDescription: "",
        keywords: [],
        sort_order: "",
      });
      setImagePreview(null);
      setImageFile(null);
      setErrors({});
    }
  };

  const handleCancel = () => {
    navigate("/admin/collections");
    setForm({
      title: "",
      handle: "",
      description: "",
      metaTitle: "",
      metaDescription: "",
      keywords: [],
      sort_order: "",
    });
    setImagePreview(null);
    setImageFile(null);
    setErrors({});
  };

  if (isEditMode && isLoading) {
    return <div>Loading collection...</div>;
  }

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
                {isEditMode ? "Edit Collection" : "Add Collection"}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex justify-end gap-2 mt-auto">
          <Button variant={"outline"} onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white"
            onClick={handleSave}
          >
            Save
          </Button>
        </div>
      </div>

      {/* Form Body */}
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
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          <div>
            <p className="text-[#09090B] mb-1 text-sm">Handle</p>
            <Input
              name="handle"
              placeholder="Enter"
              value={form.handle}
              onChange={handleInputChange}
            />
            {errors.handle && (
              <p className="text-red-500 text-xs mt-1">{errors.handle}</p>
            )}
          </div>

          <div>
            <p className="text-[#09090B] mb-1 text-sm">Sort order</p>
            <Select value={form.sort_order} onValueChange={handleSortChange}>
              <SelectTrigger id="sort_order">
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
            {errors.sort_order && (
              <p className="text-red-500 text-xs mt-1">{errors.sort_order}</p>
            )}
          </div>
        </div>

        {/* Description & Image */}
        <div className="mt-6 flex flex-col md:flex-row gap-y-6 gap-x-4 w-full">
          <div className="w-full md:w-1/2">
            <p className="text-[#09090B] mb-1 text-sm">Description</p>
            <DescriptionEditor
              value={form.description}
              onChange={(val) =>
                setForm((prev) => ({ ...prev, description: val }))
              }
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description}</p>
            )}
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
              <div className="text-xs text-red-500 mt-1">{errors.image}</div>
              <div className="text-xs text-[#71717A] mt-1">
                JPG, PNG - Max file size 2MB
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-4 rounded-lg bg-[#F5F5F5] p-4">
        <h2 className="text-base font-semibold mb-6">SEO Settings (Optional)</h2>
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
