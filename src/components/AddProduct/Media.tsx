import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { uploadImages } from "@/api/productApi";

function Media({ form, setFormData }: any) {
    const [thumbnail, setThumbnail] = useState<File | null>(null);
    const [galleryImages, setGalleryImages] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);

    const {
        getRootProps: getThumbRootProps,
        getInputProps: getThumbInputProps,
        isDragActive: isThumbDragActive,
    } = useDropzone({
        accept: { "image/*": [] },
        multiple: false,
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) setThumbnail(acceptedFiles[0]);
        },
    });

    // ✅ Gallery Dropzone
    const {
        getRootProps: getGalleryRootProps,
        getInputProps: getGalleryInputProps,
        isDragActive: isGalleryDragActive,
    } = useDropzone({
        accept: { "image/*": [] },
        multiple: true,
        onDrop: (acceptedFiles) => {
            setGalleryImages((prev) => [...prev, ...acceptedFiles]);
        },
    });

    // ✅ Upload function
    const handleUpload = async () => {
        if (!thumbnail) toast.error("Thumbnail image is required");

        // galleryImages.forEach((file, index) => {
        //   formData.append("galleryImages", file);
        // });

        try {
            setUploading(true);
            const formData = new FormData();
            if (thumbnail) {
                formData.append("images", thumbnail);
            }
            const res = await uploadImages(formData);
            const thumbnailImage = res?.images[0];
            setFormData({ ...form, thumbnail: thumbnailImage });

            const imagesFormData = new FormData();
            galleryImages.forEach((file, index) => {
                imagesFormData.append("images", file);
            });
            const subImages = await uploadImages(imagesFormData);
            setFormData({ ...form, images: subImages.images });
        } catch (error) {
            console.error(error);
            alert("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="p-6 bg-gray-50 rounded-xl space-y-8">
            {/* Thumbnail Upload */}
            <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Thumbnail Image</h2>
                <div
                    {...getThumbRootProps()}
                    className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition ${
                        isThumbDragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300"
                    }`}
                >
                    <input {...getThumbInputProps()} />
                    {thumbnail ? (
                        <img src={URL.createObjectURL(thumbnail)} alt="Thumbnail preview" className="h-32 w-32 object-cover rounded-lg shadow-md" />
                    ) : (
                        <p className="text-gray-500 text-sm">Drag & drop thumbnail here, or click to select</p>
                    )}
                </div>
            </div>

            {/* Gallery Upload */}
            <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Gallery Images</h2>
                <div
                    {...getGalleryRootProps()}
                    className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition ${
                        isGalleryDragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300"
                    }`}
                >
                    <input {...getGalleryInputProps()} />
                    <p className="text-gray-500 text-sm">Drag & drop images here, or click to select multiple</p>
                </div>

                {galleryImages.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                        {galleryImages.map((file, index) => (
                            <div key={index} className="relative h-24 w-24 overflow-hidden rounded-md border border-gray-200 shadow-sm">
                                <img src={URL.createObjectURL(file)} alt={`gallery-${index}`} className="h-full w-full object-cover" />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ✅ Upload button */}
            <div className="pt-4">
                <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className={`px-6 py-2 rounded-lg text-white font-medium ${uploading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"}`}
                >
                    {uploading ? "Uploading..." : "Upload"}
                </button>
            </div>
        </div>
    );
}

export default Media;
