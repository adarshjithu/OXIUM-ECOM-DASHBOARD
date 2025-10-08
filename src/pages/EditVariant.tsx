import { getProductById, updateProductVariants } from "@/api/productApi";
import { deleteImage } from "@/api/uploadApi";
import EditVariantComponent from "@/components/EditProduct/Variants";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router";

function EditVariant() {
    const { id } = useParams();
    const [variants, setVariants] = useState<any>([]);
    const [availableAttributes, setAvailableAttributes] = useState<any>([]); // pass attributes here if needed

    const handleSave = async () => {
        try {

            const res = await updateProductVariants(variants,id as string)
            if(res?.success){
                toast.success("Product variants successfully updated")
            }
        } catch (error) {
            toast.error(error as string);
        }
    };

    useEffect(() => {
        if (!id) return;
        const fetchData = async () => {
            try {
                const res = await getProductById(id as string);
                setVariants(res?.data?.variants);
                setAvailableAttributes(res?.data?.attributes || []);
            } catch (error) {
                toast.error("Failed to fetch product");
            }
        };
        fetchData();
    }, [id]);

    const handleUpdateVariant = (variantId: string, field: string, value: any) => {
        setVariants((prev: any) => prev.map((v: any) => (v.id === variantId ? { ...v, [field]: value } : v)));
    };

    const handleRemoveVariant = async (variantId: string) => {
        // Update state first
        setVariants((prev: any) => prev.filter((v: any) => v?.sku !== variantId));

        // Find the variant
        const index = variants.findIndex((obj: any) => obj?.sku === variantId);
        console.log(index);

        if (index === -1) {
            return Promise.resolve(); // nothing to remove
        }

        const images = variants[index].images;

        if (images?.length > 0) {
            return Promise.all(images.map((img: any, i: number) => deleteImage({ url: img })))
                .then(() => {
                    console.log("All images deleted for variant:", variantId);
                })
                .catch((err) => {
                    console.error("Error deleting images:", err);
                });
        }

        return Promise.resolve();
    };

    const onUpdate = (sku: string, field = "images", images: string[]) => {
        setVariants((prev: any) => {
            return prev?.map((obj: any) => {
                return obj?.sku === sku ? { ...obj, images: images } : obj;
            });
        });
    };

    return (
        <div className="space-y-4">
            {variants?.map((variant: any, index: number) => (
                <EditVariantComponent
                    key={index}
                    variant={{ ...variant, id: variant?.sku }}
                    availableAttributes={availableAttributes}
                    onUpdate={onUpdate}
                    onRemove={handleRemoveVariant}
                    setVariants={setVariants}
                />
            ))}
            <div className="flex flex-row justify-end items-center">
                <button onClick={handleSave} className="bg-blue-600 text-white rounded-lg  px-4 py-2">
                    Save Product
                </button>
            </div>
        </div>
    );
}

export default EditVariant;
