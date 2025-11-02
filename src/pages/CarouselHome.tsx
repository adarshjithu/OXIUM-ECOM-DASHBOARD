import React, { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Plus, X, Trash2, Pencil } from "lucide-react";
import useCreateCarosel, { useDeleteCarousel, useGetCarousel, useUpdateCarousel } from "@/store/useCarosel";
import DeleteModal from "@/components/common/DeleteModal";
import { getAllCollections } from "@/api/caroselApi";

interface CarouselDoc {
    id: number;
    images: string[];
    isActive: boolean;
}

const CarouselHome: React.FC = () => {
    const [carousels, setCarousels] = useState<CarouselDoc[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [formName, setFormName] = useState(""); // heading
    const [formImage, setFormImage] = useState<File | null>(null);
    const [formPreview, setFormPreview] = useState<string>("");
    const [formActive, setFormActive] = useState(true);
    const [formCollectionId, setFormCollectionId] = useState<string>(""); // selected collection id
    const [formCollectionTitle, setFormCollectionTitle] = useState<string>("");
    const [formCollectionHandle, setFormCollectionHandle] = useState<string>("");

    const [limit, setLimit] = useState(10);
    const [page, setPage] = useState(1);
    const { mutate: createCarousel } = useCreateCarosel();
    const { data } = useGetCarousel({ limit, page });
    const { mutate: updateCarousel } = useUpdateCarousel();
    const [udpateData, setUpdateData] = useState<any>(null);
    const [deleteModal, setDelteModal] = useState(false);
    const [selectedItemId, setSelectedItemId] = useState<any>(null);
    const { mutate: deleteCarousel } = useDeleteCarousel();
    const [collections, setCollections] = useState<Record<string, any>[]>([]);
    const [isDragActive, setIsDragActive] = useState(false);

    // Add new carousel
    const addCarousel = () => {
        setShowForm(true);
        setFormName("");
        setFormImage(null);
        setFormPreview("");
        setFormActive(true);
        setFormCollectionId("");
        setFormCollectionTitle("");
        setFormCollectionHandle("");
        setUpdateData(null);
    };

    // Handle form image input
    const handleFormImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFormImage(file);
            setFormPreview(URL.createObjectURL(file));
        }
    };

    const handleFormDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files).filter((file) => file.type.startsWith("image/"));
        if (files.length > 0) {
            setFormImage(files[0]);
            setFormPreview(URL.createObjectURL(files[0]));
        }
    };

    const removeFormImage = () => {
        setFormImage(null);
        setFormPreview("");
    };

    // Submit form
    const handleFormSubmit = (e: React.FormEvent) => {
        
        e.preventDefault();
        if (!formImage && !udpateData) return;
        
        const formData = new FormData();
        if (formImage) formData.append("image", formImage);
        formData.append("isActive", String(formActive));
        formData.append("heading", formName);
        formData.append("collectionId", formCollectionId);
        formData.append("collectionTitle", formCollectionTitle);
        formData.append("collectionHandle", formCollectionHandle);

        if (udpateData) {
            updateCarousel({ id: udpateData?._id, data: formData as any });
        } else {
            createCarousel(formData as any);
        }

        setShowForm(false);
    };

    // Cancel form
    const handleFormCancel = () => {
        setShowForm(false);
    };

    useEffect(() => {
        const fetchData = async () => {
            const res = await getAllCollections();
            setCollections(res?.data || []);
        };
        fetchData();
    }, []);

    return (
        <div className="max-w-5xl mx-auto p-8">
            <div className="flex justify-end mb-8">
                <button
                    className="flex items-center gap-2 px-4 py-2 bg-[#0D2C8D] text-white rounded-lg shadow hover:bg-blue-700 font-semibold text-base transition"
                    onClick={addCarousel}
                >
                    <Plus className="w-5 h-5" /> Add New Carousel
                </button>
            </div>

            {/* Add/Edit Form */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white border border-blue-200 rounded-2xl shadow-2xl p-8 w-full max-w-sm relative">
                        <form onSubmit={handleFormSubmit}>
                            <h2 className="text-xl font-bold mb-4 text-blue-800 text-center">
                                {udpateData ? "Edit Carousel" : "Add New Carousel"}
                            </h2>

                            {/* Heading */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Carousel Heading</label>
                                <input
                                    type="text"
                                    value={formName}
                                    onChange={(e) => setFormName(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter heading"
                                    required
                                />
                            </div>

                            {/* Collection Dropdown */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-2">Select Collection</label>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formCollectionId}
                                    onChange={(e) => {
                                        const selected = collections.find((c) => c._id === e.target.value);
                                        if (selected) {
                                            setFormCollectionId(selected._id);
                                            setFormCollectionTitle(selected.title);
                                            setFormCollectionHandle(selected.handle);
                                        }
                                    }}
                                    required
                                >
                                    <option value="" disabled>
                                        -- Select a Collection --
                                    </option>
                                    {collections.map((c) => (
                                        <option key={c._id} value={c._id}>
                                            {c.title} ({c.handle})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Image Upload */}
                            <div className="mb-6 flex flex-col items-center">
                                <label className="block text-sm font-medium mb-2">Carousel Image</label>
                                <div
                                    className={`w-40 h-40 flex flex-col items-center justify-center border-2 rounded-lg mb-4 transition-all cursor-pointer relative ${
                                        isDragActive ? "border-blue-500 bg-blue-50" : "border-dashed border-blue-300 bg-white"
                                    }`}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setIsDragActive(true);
                                    }}
                                    onDragLeave={(e) => {
                                        e.preventDefault();
                                        setIsDragActive(false);
                                    }}
                                    onDrop={handleFormDrop}
                                    onClick={() => {
                                        document.getElementById("carousel-image-input")?.click();
                                    }}
                                    style={{ minHeight: "10rem", minWidth: "10rem" }}
                                >
                                    {formPreview ? (
                                        <>
                                            <img
                                                src={formPreview}
                                                alt="Preview"
                                                className="w-full h-full object-cover rounded-lg border shadow"
                                            />
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeFormImage();
                                                }}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg"
                                                title="Remove"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </>
                                    ) : (
                                        <span className="text-blue-500 text-sm text-center px-2">
                                            Drag & drop or click to select image
                                        </span>
                                    )}
                                    <input
                                        id="carousel-image-input"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFormImageChange}
                                        className="hidden"
                                    />
                                </div>
                            </div>

                            {/* Active Switch */}
                            <div className="mb-8 flex items-center gap-3 justify-center">
                                <Switch checked={formActive} onCheckedChange={setFormActive} />
                                <span className="text-sm font-medium">Active</span>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4 justify-center">
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                                    disabled={!formName || !formCollectionId}
                                >
                                    {udpateData ? "Update Carousel" : "Add Carousel"}
                                </button>
                                <button
                                    type="button"
                                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                                    onClick={handleFormCancel}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Carousel List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {data?.data?.carousels?.map((obj: any) => (
                    <div key={obj?._id} className="bg-white border border-gray-200 rounded-2xl shadow-lg p-4 flex flex-col items-center">
                        <img src={obj?.image} alt={`Carousel ${obj?.id}`} className="w-full h-40 object-cover rounded-xl mb-4 shadow" />

                        <div className="flex flex-col items-center gap-1 mb-2">
                            <span className="font-semibold text-lg text-[#18181B]">{obj?.heading}</span>
                            <span className="text-xs text-gray-500">
                                {obj?.collectionTitle} ({obj?.collectionHandle})
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 w-full px-2">
                            {/* Edit */}
                            <button
                                onClick={() => {
                                    setUpdateData(obj);
                                    setShowForm(true);
                                    setFormPreview(obj?.image);
                                    setFormActive(obj?.isActive);
                                    setFormName(obj?.heading);
                                    setFormCollectionId(obj?.collectionId);
                                    setFormCollectionTitle(obj?.collectionTitle);
                                    setFormCollectionHandle(obj?.collectionHandle);
                                    setFormImage(null);
                                }}
                                className="text-blue-600 hover:text-blue-800"
                                title="Edit"
                            >
                                <Pencil size={18} />
                            </button>

                            {/* Switch */}
                            <div className="flex items-center gap-2">
                                <Switch
                                    checked={obj?.isActive}
                                    onCheckedChange={(v) => {
                                        updateCarousel({ id: obj?._id, data: { isActive: v } });
                                    }}
                                />
                                <span className={`text-sm font-medium ${obj?.isActive ? "text-green-600" : "text-gray-400"}`}>
                                    {obj?.isActive ? "Active" : "Inactive"}
                                </span>
                            </div>

                            {/* Delete */}
                            <button
                                onClick={() => {
                                    setDelteModal(true);
                                    setSelectedItemId(obj?._id);
                                }}
                                className="text-red-600 hover:text-red-800"
                                title="Delete"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Delete Modal */}
            {deleteModal && (
                <DeleteModal
                    handleClick={(arg: boolean) => {
                        if (!arg) {
                            setDelteModal(false);
                        } else {
                            deleteCarousel(selectedItemId);
                            setDelteModal(false);
                        }
                    }}
                />
            )}
        </div>
    );
};

export default CarouselHome;
