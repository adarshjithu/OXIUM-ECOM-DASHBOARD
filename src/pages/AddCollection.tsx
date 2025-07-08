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
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import DescriptionEditor from "@/components/DescriptionEditor";
import { CloudUpload } from "lucide-react";
import { useState } from "react";

function AddCollection() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  // const [form, setForm] = useState();
  const handleChange = () => {
    setImagePreview(null);
  };
  return (
    <div className="w-full">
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
      <div className="mt-4 rounded-lg bg-[#F5F5F5]  p-4">
        <h2 className="text-base font-semibold mb-6">Main Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Title</p>
            <Input placeholder="Enter" />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Handle</p>
            <Input placeholder="Enter" />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Sort order</p>
            <Select>
              <SelectTrigger id="sortOrder">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>manual</SelectContent>
              <SelectContent>created-descending</SelectContent>
              <SelectContent>created-ascending</SelectContent>
              <SelectContent>best-selling</SelectContent>
              <SelectContent>title-ascending</SelectContent>
              <SelectContent>title-descending</SelectContent>
              <SelectContent>price-ascending</SelectContent>
              <SelectContent>price-descending</SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-6 flex flex-col md:flex-row gap-y-6 gap-x-4 w-full">
          <div className="w-full md:w-1/2">
            <p className="text-[#09090B] mb-1 text-sm">Description</p>
            <DescriptionEditor />
          </div>
          <div className="w-full md:w-1/2">
            <p className="text-[#09090B] mb-1 text-sm">Upload Logo</p>
            <div>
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
                  onChange={handleChange}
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
      </div>
      <div className="mt-4 rounded-lg bg-[#F5F5F5]  p-4">
        <h2 className="text-base font-semibold mb-6">SEO Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Meta Title</p>
            <Input placeholder="Enter" />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Description</p>
            <Input placeholder="Enter" />
          </div>
          <div>
            <p className="text-[#09090B] mb-1 text-sm">Keywords</p>
            <Input placeholder="Tags" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCollection;
