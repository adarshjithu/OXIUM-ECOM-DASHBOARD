import React, { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { CloudUpload } from "lucide-react";
import { useBrandsService } from "@/store/useBrands";
import toast from "react-hot-toast";

interface AddBrandProps {
    onClose: () => void;
    onSave?: (data: BrandForm) => void;
    initialData?: Partial<BrandForm>;
    isEdit?: boolean;
}

interface BrandForm {
    _id?: string;
    name: string;
    image: File | null;
    isActive: boolean;
    logo?: string;
}

const initialForm: BrandForm = {
    name: "",
    image: null,
    isActive: true,
};

const AddBrand: React.FC<AddBrandProps> = ({ onClose, onSave, initialData, isEdit }) => {
    const [form, setForm] = useState<BrandForm>(initialForm);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const { useCreateBrand, useEditBrand } = useBrandsService();
    const { mutate: createBrand } = useCreateBrand();
    const { mutate: editBrand } = useEditBrand();
    useEffect(() => {
        if (initialData) {
            setForm({
                name: initialData.name || "",
                image: null, // keep null to allow new upload
                isActive: initialData.isActive ?? true,
            });

            if (initialData.logo && typeof initialData.logo === "string") {
                setImagePreview(initialData.logo);
            }
        }
    }, [initialData]);
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked, files } = e.target;
        if (type === "checkbox") {
            setForm((prev) => ({ ...prev, [name]: checked }));
        } else if (type === "file" && files) {
            setForm((prev) => ({ ...prev, image: files[0] }));
            setImagePreview(files[0] ? URL.createObjectURL(files[0]) : null);
        } else {
            setForm((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", form.name);
        if (form.image) {
            formData.append("image", form.image);
        }
        formData.append("isActive", form.isActive.toString());
        if (isEdit && initialData?._id) {
            editBrand({ id: initialData._id, data: formData });
        } else {
            if (!form?.image) {
                toast.error("Image is required");
                return;
            }
            createBrand(formData);
        }
        if (onSave) onSave(form);
        onClose();
    };
    return (
        <div className="fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-white rounded-l-lg shadow-lg flex flex-col animate-slide-in">
            <div className="flex justify-between items-center p-6 border-b border-[#E3E3E5]">
                <h2 className="text-lg font-medium">Adding Brand</h2>
                <button
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
                    aria-label="Close"
                    type="button"
                >
                    <span className="text-2xl text-gray-400 hover:text-gray-600">&times;</span>
                </button>
            </div>
            <form className="flex-1 flex flex-col gap-6 p-6" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm  mb-1">
                        Brand Name<span className="text-red-500">*</span>
                    </label>
                    <Input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full border border-[#E4E4E7] rounded px-3 py-2 focus:outline-none  placeholder:text-xs placeholder:text-[#71717A]"
                        placeholder="Enter"
                    />
                    <div className="text-xs text-[#71717A] mt-1">Should be unique and trimmed</div>
                </div>
                <div>
                    <label className="block text-sm  mb-1">Upload Logo</label>
                    <div className="border-dashed border-2 border-gray-200 rounded-lg flex flex-col items-center justify-center py-8">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="w-20 h-20 object-cover mb-2 rounded" />
                        ) : (
                            <div className="p-2 border border-[#DBDBDE] mb-2 rounded-md ">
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
                        <label htmlFor="brand-logo-upload" className="cursor-pointer px-4 py-2 text-sm   rounded text-[#0D2C8D] font-medium">
                            Browse
                        </label>
                        <div className="text-xs text-[#71717A] mt-1">JPG, PNG - Max file size 2MB</div>
                    </div>
                </div>
                <div>
                    <label className="block text-sm  mb-1">isActive</label>
                    <div className="flex items-center gap-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} className="sr-only peer" />
                            <div
                                className="w-11 h-6 bg-gray-200 
      rounded-full 
      transition-all
      peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]
    "
                            ></div>
                            <div
                                className="
      absolute left-1 top-1 
      bg-white w-4 h-4 rounded-full shadow 
      transition-all
      peer-checked:translate-x-5
    "
                            ></div>
                        </label>
                    </div>{" "}
                    <span className="text-xs text-gray-500">Default ON (active)</span>
                </div>
                <div className="flex justify-end gap-2 mt-auto">
                    <Button variant={"outline"} onClick={onClose}>
                        Cancel
                    </Button>

                    <Button className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white">Save</Button>
                </div>
            </form>
        </div>
    );
};

export default AddBrand;
