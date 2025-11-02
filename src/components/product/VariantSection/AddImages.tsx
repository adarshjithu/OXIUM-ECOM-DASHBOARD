import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { deleteImage } from "@/api/uploadApi";

interface AddImagesProps {
    setAddImageModal: (open: boolean) => void;
    setVariants: any;
    variant: any;
    onUpdate: any;
}

const AddImages: React.FC<AddImagesProps> = ({ setAddImageModal, onUpdate, setVariants, variant }) => {
    const [images, setImages] = useState<string[]>(variant?.images || []);
    const [loading, setLoading] = useState<boolean>(false);

    // Upload a single file
    const handleImageUpload = async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await axios.post("http://localhost:5000/api/v1/images/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return response.data.url;
        } catch (error) {
            console.error("Image upload failed:", error);
            toast.error(`Failed to upload ${file.name}`);
            throw error;
        }
    };

    useEffect(() => {
        setImages(variant?.images?.length > 0 ? variant?.images : []);
    }, []);

    // Handle file input change
    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setLoading(true);

        try {
            const uploadPromises = Array.from(files).map((file) => handleImageUpload(file));
            const urls = await Promise.all(uploadPromises);

            // Remove duplicates
            const uniqueUrls = Array.from(new Set([...images, ...urls]));

            setImages(uniqueUrls);

            onUpdate(variant.id, "images", [...variant?.images, ...uniqueUrls]);
            setVariants((prev: any) => {
                return prev.map((obj: any) => {
                    if (obj?.sku == variant.sku) {
                        return { ...variant, images: uniqueUrls };
                    } else {
                        return obj;
                    }
                });
            });
            toast.success("Images uploaded successfully!");
        } catch (error) {
            // Already handled in handleImageUpload
        } finally {
            setLoading(false);
        }
    };

    // Handle deleting an image
    const handleDelete = async (urlToDelete: string) => {
        const updatedImages = images.filter((url) => url !== urlToDelete);
        setImages(updatedImages);
        setVariants((prev: any) => {
          return prev.map((obj: any) => {
              if (obj?.sku == variant.sku) {
                  return { ...variant, images: updatedImages };
              } else {
                  return obj;
              }
          });
      });
        
        const res = await deleteImage({ url: urlToDelete });
        if (res?.success) {
            toast.success("Image successfully removed");
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl shadow-lg relative">
                <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-700" onClick={() => setAddImageModal(false)}>
                    ✕
                </button>

                <h2 className="text-xl font-semibold mb-6">Edit Product Images</h2>

                {/* Drag & Drop / Click area */}
                <label
                    className={`flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-500 transition mb-4 ${
                        loading ? "opacity-50 pointer-events-none" : ""
                    }`}
                >
                    <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v4h16v-4M12 12v8m0 0l-4-4m4 4l4-4M12 4v8" />
                    </svg>
                    <span className="text-gray-500 mb-2">Drag & drop images here or click to browse</span>
                    <span className="text-gray-400 text-sm">JPG, PNG, or GIF (max. 5MB each)</span>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={handleChange} disabled={loading} />
                </label>

                {loading && <p className="text-gray-500 mb-4">Uploading...</p>}

                {/* Gallery */}
                {images.length > 0 && (
                    <div className="grid grid-cols-5 gap-4 mt-4">
                        {images.map((url) => (
                            <div key={url} className="relative group">
                                <img src={url} alt="uploaded" className="w-full h-24 object-cover rounded" />
                                <button
                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                                    onClick={() => handleDelete(url)}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AddImages;
