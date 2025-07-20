import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { getProductImages } from "@/api/productApi";

interface ImageEditModalProps {
    onOpenChange: (open: boolean) => void;
    productId: string;
}

const ImageEditModal: React.FC<ImageEditModalProps> = ({ onOpenChange, productId }) => {
    const [thumbnail, setThumbnail] = useState("");
    const [images, setImages] = useState<string[]>([]);

    useEffect(() => {
        const fetchProductImages = async () => {
            try {
                const res = await getProductImages(productId);
                setImages(res?.data?.images || []);
                setThumbnail(res?.data?.thumbnail || "");
            } catch (err: any) {
                toast.error(err as string);
            }
        };
        if (productId) {
            fetchProductImages();
        }
    }, [productId]);

    // Dummy handlers
    const handleChangeThumbnail = () => toast("Change Thumbnail Clicked");
    const handleChangeSubImage = (idx: number) => toast(`Change Sub Image #${idx + 1}`);
    const handleDeleteSubImage = (idx: number) => toast(`Delete Sub Image #${idx + 1}`);
    const handleUploadNew = () => toast("Upload New Sub Image Clicked");

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
            <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col items-center relative">
                <h2 className="text-3xl font-bold mb-6 text-center">Edit Product Images</h2>
                {/* Main Thumbnail at the Top */}
                <div className="flex flex-col items-center mb-10 w-full">
                    <span className="text-lg font-semibold mb-2">Main Image (Thumbnail)</span>
                    <img
                        src={thumbnail || "https://placehold.co/240x240/png?text=Thumbnail"}
                        alt="Thumbnail"
                        className="rounded-xl border shadow-md w-48 h-48 object-cover mb-3"
                    />
                    <Button variant="outline" className="w-40" onClick={handleChangeThumbnail}>
                        Change Thumbnail
                    </Button>
                </div>
                {/* Sub Images Grid Below */}
                <div className="w-full">
                    <span className="text-lg font-semibold mb-2 block text-center">Sub Images</span>
                    <div className="max-h-72 overflow-y-auto pr-2">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
                            {images && images.length > 0 ? (
                                images.map((img, idx) => (
                                    <div key={idx} className="flex flex-col items-center bg-gray-50 rounded-lg p-3 shadow-sm border">
                                        <img
                                            src={img || "https://placehold.co/120x120/png?text=Sub+Image"}
                                            alt={`Sub Image ${idx + 1}`}
                                            className="rounded-lg w-28 h-28 object-cover mb-2 border"
                                        />
                                        <div className="flex gap-2 w-full justify-center">
                                            <Button variant="outline" size="sm" className="w-20" onClick={() => handleChangeSubImage(idx)}>
                                                Change
                                            </Button>
                                            <Button variant="destructive" size="sm" className="w-20" onClick={() => handleDeleteSubImage(idx)}>
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-2 sm:col-span-3 text-gray-400 text-center py-8">No sub images</div>
                            )}
                        </div>
                    </div>
                    <div className="flex justify-center mt-6">
                        <Button variant="secondary" className="w-52" onClick={handleUploadNew}>
                            Upload New Sub Image
                        </Button>
                    </div>
                </div>
                <Button variant="secondary" className="w-40 mt-8" onClick={() => onOpenChange(false)}>
                    Close
                </Button>
            </div>
        </div>
    );
};

export default ImageEditModal;
