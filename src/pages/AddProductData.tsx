import { createProduct } from "@/api/productApi";
import BasicInfo from "@/components/AddProduct/BasicInfo";
import Media from "@/components/AddProduct/Media";
import PriceAndnventory from "@/components/AddProduct/PriceAndnventory";
import Seo from "@/components/AddProduct/Seo";
import Tabs from "@/components/AddProduct/Tabs";
import VariantsList from "@/components/AddProduct/Variants";

import { useState } from "react";
import toast from "react-hot-toast";

function AddProductData() {
    const [selectedTab, setSelectedTab] = useState("Basic Info");
    const [variants, setVariants] = useState<any>([]);

    const [variantAttributes, setVariantAttributes] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        category: "",
        description: "",
        shortDescription: "",
        brand: "",
        tags: [],
        collection_ids: [],
        images: [],
        thumbnail: "",
        minPrice: "",
        maxPrice: "",
        taxable: false,
        taxCode: "",
        seo: { title: "", description: "", keywords: "" },
        publishedAt: "",
        basePrice: {
            mrp: "",
            sellingPrice: "",
            costPrice: "",
        },
        baseInventory: { stock: "", lowStockThreshold: "", backOrder: true, trackInventory: true },
        
        isFreeShipping: "",
        isDealOfTheDay: "",
        isFeatured: "",
        shippingClass: "",
        variants:[],
        variantGroupBy:'',
        hasVariants: false,
        variantAttributes:[]
    });

    console.log(formData, "asdfasdf");
    const handleSave = async () => {
        try {
            const res = await createProduct({...formData,variants:variants,variantAttributes:variantAttributes,variantGroupBy:variantAttributes[0]});
            console.log(res);
        } catch (error) {
            toast.error(error as string);
        }
    };
    return (
        <div className="w-full h-full">
            <Tabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
            {selectedTab == "Basic Info" && (
                <BasicInfo
                    onNext={(data: any) => {
                        setFormData({ ...formData, ...data });
                        setSelectedTab("Price & Inventory");
                    }}
                    setFormData={setFormData}
                    formData={formData}
                />
            )}
            {selectedTab == "Price & Inventory" && (
                <PriceAndnventory
                    setFormData={setFormData}
                    formData={formData}
                    // onNext={(data: any) => {
                    //     setFormData({ ...formData, ...data });
                    // }}
                />
            )}

            {selectedTab == "Variants" && (
                <VariantsList
                    variantAttributes={variantAttributes}
                    setVariantAttributes={setVariantAttributes}
                    variants={variants}
                    setVariants={setVariants}
                    formData={formData}
                    setFormData={setFormData}
                />
            )}
            {selectedTab == "Media" && <Media form={formData} setFormData={setFormData} />}
            {selectedTab == "SEO & Tags" && <Seo handleSave={handleSave} setFormData={setFormData} formData={formData} />}
        </div>
    );
}

export default AddProductData;
