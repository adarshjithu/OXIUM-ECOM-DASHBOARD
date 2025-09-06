import React, { useEffect, useState, useRef, useCallback } from "react";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { getProductImages, updateThumbnail, uploadProductImages, deleteProductImage } from "../../api/productApi";
import { Loader2, Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageEditModalProps {
    onOpenChange: (open: boolean) => void;
    productId: string;
}

const ImageEditModal: React.FC<ImageEditModalProps> = ({ onOpenChange, productId }) => {
    // Thumbnail states
    const [thumbnail, setThumbnail] = useState("");
    const [loadingThumbnail, setLoadingThumbnail] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const thumbnailInputRef = useRef<HTMLInputElement>(null);

    // Sub-images states
    const [images, setImages] = useState<string[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadingImages, setUploadingImages] = useState(false);
    const [deletingIndex, setDeletingIndex] = useState<number | null>(null);
    const dropRef = useRef<HTMLDivElement>(null);
    const imagesInputRef = useRef<HTMLInputElement>(null);

    // Fetch initial images
    useEffect(() => {
        const fetchProductImages = async () => {
            try {
                const res = await getProductImages(productId);
                setImages(res?.data?.images || []);
                setThumbnail(res?.data?.thumbnail || "");
            } catch (err: any) {
                toast.error(err?.message || "Failed to load product images");
            }
        };
        if (productId) {
            fetchProductImages();
        }
    }, [productId]);

    // Thumbnail handlers
    const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];
        setSelectedFile(file);
        setThumbnail(URL.createObjectURL(file));
    };

    const handleSaveThumbnail = async () => {
        if (!selectedFile) {
            toast.error("Please select a file first");
            return;
        }

        const formData = new FormData();
        formData.append("thumbnail", selectedFile);

        try {
            setLoadingThumbnail(true);
            const res = await updateThumbnail(productId, formData);
            setThumbnail(res?.thumbnail || "");
            setSelectedFile(null);
            if (thumbnailInputRef.current) {
                thumbnailInputRef.current.value = "";
            }
            toast.success("Thumbnail updated successfully!");
        } catch (err: any) {
            toast.error(err?.message || "Failed to update thumbnail");
        } finally {
            setLoadingThumbnail(false);
        }
    };

    const handleCancelThumbnail = () => {
        setSelectedFile(null);
        if (thumbnailInputRef.current) {
            thumbnailInputRef.current.value = "";
        }
        // Reset to original thumbnail
        const fetchOriginal = async () => {
            try {
                const res = await getProductImages(productId);
                setThumbnail(res?.data?.thumbnail || "");
            } catch (err) {
                console.error("Failed to reset thumbnail", err);
            }
        };
        fetchOriginal();
    };

    // Sub-image handlers
    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleUploadFiles(files);
        }
    };

    const handleImageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleUploadFiles(e.target.files);
        }
    };

    const handleUploadFiles = async (files: FileList) => {
        const validFiles = Array.from(files).filter(file => 
            file.type.match('image.*') && file.size <= 5 * 1024 * 1024 // 5MB limit
        );

        if (validFiles.length === 0) {
            toast.error("Please select valid image files (max 5MB each)");
            return;
        }

        const formData = new FormData();
        validFiles.forEach(file => {
            formData.append('images', file);
        });

        try {
            setUploadingImages(true);
            const res = await uploadProductImages(productId, formData);
            setImages(res?.images)
            toast.success(`${validFiles.length} image(s) uploaded successfully!`);
            if (imagesInputRef.current) {
                imagesInputRef.current.value = "";
            }
        } catch (err: any) {
            toast.error(err?.message || "Failed to upload images");
        } finally {
            setUploadingImages(false);
        }
    };

    const handleDeleteImage = async (index: number) => {
        try {
            setDeletingIndex(index);
            const imageUrl = images[index];
           const res =  await deleteProductImage(productId, imageUrl);
             setImages(res?.images);
            toast.success("Image deleted successfully");
        } catch (err: any) {
            toast.error(err?.message || "Failed to delete image");
        } finally {
            setDeletingIndex(null);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
            <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col relative">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Edit Product Images</h2>
                    <button 
                        onClick={() => onOpenChange(false)}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="flex flex-col md:flex-row gap-8 overflow-auto">
                    {/* Thumbnail Section */}
                    <div className="flex flex-col items-center w-full md:w-1/3">
                        <div className="w-full mb-4">
                            <h3 className="text-lg font-semibold mb-3 text-center">Main Thumbnail</h3>
                            <div className="flex flex-col items-center">
                                <div className="relative mb-3">
                                    <img
                                        src={thumbnail || "https://placehold.co/300x300/png?text=Thumbnail"}
                                        alt="Thumbnail"
                                        className="rounded-xl border shadow-md w-full aspect-square object-cover"
                                    />
                                </div>
                                <div className="flex flex-col items-center gap-3 w-full">
                                    <Button
                                        variant="outline"
                                        className="w-full relative overflow-hidden group"
                                        disabled={loadingThumbnail}
                                    >
                                        <div className="flex items-center justify-center gap-2">
                                            {selectedFile ? (
                                                <span>New Image Selected</span>
                                            ) : (
                                                <>
                                                    <Upload className="h-4 w-4 group-hover:translate-y-[-1px] transition-transform" />
                                                    <span>Change Thumbnail</span>
                                                </>
                                            )}
                                        </div>
                                        <input
                                            ref={thumbnailInputRef}
                                            type="file"
                                            accept="image/*"
                                            className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                                            onChange={handleThumbnailChange}
                                            disabled={loadingThumbnail}
                                        />
                                    </Button>
                                    {selectedFile && (
                                        <div className="flex gap-2 w-full">
                                            <Button
                                                variant="default"
                                                className="flex-1"
                                                onClick={handleSaveThumbnail}
                                                disabled={loadingThumbnail}
                                            >
                                                {loadingThumbnail ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : "Save"}
                                            </Button>
                                            <Button
                                                variant="outline"
                                                className="flex-1"
                                                onClick={handleCancelThumbnail}
                                                disabled={loadingThumbnail}
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground mt-2 text-center">
                                    JPG, PNG or GIF (max. 5MB)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sub Images Section */}
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-3 text-center">Product Gallery</h3>
                        
                        {/* Drag and Drop Area */}
                        <div 
                            ref={dropRef}
                            className={`border-2 border-dashed rounded-lg p-6 text-center mb-4 transition-colors ${
                                isDragging ? 'border-primary bg-primary/10' : 'border-gray-300'
                            }`}
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                        >
                            <div className="flex flex-col items-center justify-center gap-2">
                                <Upload className="h-10 w-10 text-gray-400" />
                                <p className="text-sm text-gray-500">
                                    {isDragging ? 'Drop images here' : 'Drag & drop images here or click to browse'}
                                </p>
                                <input
                                    ref={imagesInputRef}
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={handleImageInputChange}
                                />
                                <Button
                                    variant="outline"
                                    className="mt-2"
                                    onClick={() => imagesInputRef.current?.click()}
                                    disabled={uploadingImages}
                                >
                                    {uploadingImages ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                            Uploading...
                                        </>
                                    ) : 'Select Images'}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    JPG, PNG or GIF (max. 5MB each)
                                </p>
                            </div>
                        </div>

                        {/* Images Grid */}
                        {images.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {images.map((img, idx) => (
                                    <div key={idx} className="relative group">
                                        <div className="aspect-square overflow-hidden rounded-lg border bg-gray-50">
                                            <img
                                                src={img}
                                                alt={`Product image ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => handleDeleteImage(idx)}
                                                disabled={deletingIndex === idx}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                {deletingIndex === idx ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    "Delete"
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                                <ImageIcon className="h-12 w-12 mb-2" />
                                <p>No images in gallery yet</p>
                                <p className="text-sm">Upload some using the area above</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageEditModal;