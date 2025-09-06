import { useEffect, useState } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { SelectContent, SelectItem, SelectTrigger, SelectValue,Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCouponService } from "@/store/useCoupon";
import { useLocation, useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { getAddCouponData } from "@/api/couponApi";
import Selected from 'react-select';


export default function CreateDiscount() {
    const [brandOptions, setBrandOptions] = useState([]);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [productOptions, setProductOptions] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [errors,setErrors] = useState({code:"",discountValue:"",discountType:'',minCartValue:"",validTill:""})
   
    

    const navigate = useNavigate();
    const { useCreateCoupon, useEditCoupon } = useCouponService();
    const location = useLocation();
    const editData = location.state;
    const params =  useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getAddCouponData(params.id as string);
                const coupon = res.data.coupon;
                console.log(coupon)
                

                // Transform data for react-select
                const brandOptions = res?.data?.brands?.map(brand => ({
                    value: brand._id,
                    label: brand.name
                })) || [];
                
                const categoryOptions = res?.data?.categories?.map(category => ({
                    value: category._id,
                    label: category.name
                })) || [];
                
                const productOptions = res?.data?.products?.map(product => ({
                    value: product._id,
                    label: product.name
                })) || [];

                setBrandOptions(brandOptions);
                setCategoryOptions(categoryOptions);
                setProductOptions(productOptions);

                // If edit mode, set the selected values
                if (editData) {
                    if (editData.brands) {
                        setSelectedBrands(brandOptions.filter(brand => 
                            editData.brands.includes(brand.value)
                        ));
                    }
                    if (editData.categories) {
                        setSelectedCategories(categoryOptions.filter(category => 
                            editData.categories.includes(category.value)
                        ));
                    }
                    if (editData.products) {
                        setSelectedProducts(productOptions.filter(product => 
                            editData.products.includes(product.value)
                        ));
                    }
                }
            } catch (error) {
                toast.error((error as any).message);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (editData) {
            setFormData({
                ...editData,
                validFrom: editData.validFrom ? new Date(editData.validFrom).toISOString().split("T")[0] : "",
                validTill: editData.validTill ? new Date(editData.validTill).toISOString().split("T")[0] : "",
            });
        }
    }, [editData]);

    const { mutate: createCoupon } = useCreateCoupon();
    const { mutate: editCoupon } = useEditCoupon();
    const [formData, setFormData] = useState({
        code: "",
        description: "",
        discountType: "",
        discountValue: "",
        validFrom: "",
        validTill: "",
        minCartValue: "",
        maxDiscountAmount: "",
        usageLimit: {
            total: "",
            perUser: "",
        },
        firstOrderOnly: false,
        isActive: true,
        applicableBrands: [],
        applicableCategories: [],
        applicableProducts: []
    });

    const handleChange = (field: string, value: any) => {
        if (field.startsWith("usageLimit.")) {
            const key = field.split(".")[1];
            setFormData((prev) => ({
                ...prev,
                usageLimit: {
                    ...prev.usageLimit,
                    [key]: value,
                },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [field]: value }));
        }
    };

    const handleBrandChange = (selectedOptions:any) => {
        setSelectedBrands(selectedOptions);
        setFormData(prev => ({
            ...prev,
            brands: selectedOptions.map((option:any) => option.value)
        }));
    };

    const handleCategoryChange = (selectedOptions:any) => {
        setSelectedCategories(selectedOptions);
        setFormData(prev => ({
            ...prev,
            categories: selectedOptions.map((option:any) => option.value)
        }));
    };

    const handleProductChange = (selectedOptions:any) => {
        setSelectedProducts(selectedOptions);
        setFormData(prev => ({
            ...prev,
            products: selectedOptions.map((option:any) => option.value)
        }));
    };

    const handleSave = () => {

        const newErrors: any = {};

        
        if (!formData.code) newErrors.code = "Code is required";
        if (!formData.discountType) newErrors.discountType = "Discount type is required";
        if (!formData.discountValue) newErrors.discountValue = "Discount value is required";
        if (!formData.minCartValue) newErrors.minCartValue = "Min cart value is required";
        if (!formData.validTill) newErrors.validTill = "Valid till date is required";
      
        setErrors(newErrors);
      
        if (Object.keys(newErrors).length > 0) return;
        if (editData) {
            const editedData = {
                code: formData.code,
                description: formData.description,
                discountType: formData.discountType,
                discountValue: formData.discountValue,
                validFrom: formData.validFrom,
                validTill: formData.validTill,
                minCartValue: formData.minCartValue,
                maxDiscountAmount: formData.maxDiscountAmount,
                usageLimit: {
                    total: formData.usageLimit.total,
                    perUser: formData.usageLimit.perUser,
                },
                firstOrderOnly: formData.firstOrderOnly,
                isActive: formData.isActive,
                applicableCategories: formData.brands,
                applicableBrands: formData.categories,
                applicableProducts: formData.products
            };
            editCoupon({ id: editData?._id, data: editedData });
            // navigate("/coupons");
        } else {
            // navigate("/coupons");
            const newFormData ={
                ...formData,discountValue:Number(formData.discountValue),
                minCartValue:Number(formData.minCartValue),
                maxDiscountAmount:Number(formData.maxDiscountAmount),

            }
            createCoupon(newFormData);
        }
    };

    // Custom styles for react-select
    const customStyles = {
        control: (provided) => ({
            ...provided,
            minHeight: '42px',
            border: '1px solid #E4E4E7',
            borderRadius: '6px',
            '&:hover': {
                borderColor: '#E4E4E7'
            }
        }),
        multiValue: (provided) => ({
            ...provided,
            backgroundColor: '#F0F0F0',
            borderRadius: '4px'
        }),
        multiValueLabel: (provided) => ({
            ...provided,
            color: '#333'
        }),
        multiValueRemove: (provided) => ({
            ...provided,
            color: '#999',
            ':hover': {
                backgroundColor: '#E0E0E0',
                color: '#333'
            }
        })
    };

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-6">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/coupons" className="capitalize">
                                Coupons
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage className="capitalize text-[#845C04] bg-[#FFF9E7] px-3 py-1 rounded-sm">Create Coupon</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <div className="flex gap-2">
                    <Button variant="outline" className="rounded-md px-5 py-2 border-[#EBEBEB]">
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white rounded-md px-5 py-2 hover:bg-[#0f2c7d]"
                    >
                        Save
                    </Button>
                </div>
            </div>

            <section className="bg-[#F5F5F5] rounded-md p-6 mb-6">
                <h2 className="font-medium text-base mb-4">Basic details</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                        <Label htmlFor="code" className="font-normal text-sm mb-1">
                            Code
                        </Label>
                        <Input id="code" placeholder="Enter" value={formData.code} onChange={(e) => handleChange("code", e.target.value)} />
                        <span className="text-[red]">{errors?.code}</span>
                    </div>
                    <div>
                        <Label htmlFor="description" className="font-normal text-sm mb-1">
                            Description
                        </Label>
                        <textarea
                            id="description"
                            placeholder="Enter"
                            className="w-full border border-[#E4E4E7] bg-white rounded-md p-2"
                            value={formData.description}
                            onChange={(e) => handleChange("description", e.target.value)}
                        />
                    </div>
                    <div>
                        <Label htmlFor="discountType" className="font-normal text-sm mb-1">
                            Discount Type
                        </Label>
                        <Select value={formData.discountType} onValueChange={(value) => handleChange("discountType", value)}>
                            <SelectTrigger id="discountType">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="percentage">Percentage</SelectItem>
                                <SelectItem value="amount">Amount</SelectItem>
                            </SelectContent>
                        </Select>
                        <span className="text-[red]">{errors?.discountType}</span>
                    </div>
                    <div>
                        <Label htmlFor="discountValue" className="font-normal text-sm mb-1">
                            Discount Value
                        </Label>
                        <Input
                            id="discountValue"
                            placeholder="Enter"
                            value={formData.discountValue}
                            onChange={(e) => handleChange("discountValue", e.target.value)}
                        />
                        <span className="text-[red]">{errors?.discountValue}</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <Label htmlFor="validFrom" className="font-normal text-sm mb-1">
                            Valid From
                        </Label>
                        <Input
                            type="date"
                            id="validFrom"
                            placeholder="Enter"
                            value={formData.validFrom}
                            onChange={(e) => handleChange("validFrom", e.target.value)}
                        />
                    </div>
                    <div>
                        <Label htmlFor="validTill" className="font-normal text-sm mb-1">
                            Valid To
                        </Label>
                        <Input
                            id="validTill"
                            type="date"
                            placeholder="Enter"
                            value={formData.validTill}
                            onChange={(e) => handleChange("validTill", e.target.value)}
                        />
                        <span className="text-[red]">{errors?.validTill}</span>
                    </div>
                </div>
            </section>

            {/* Advanced Settings */}
            <section className="bg-[#F5F5F5] rounded-md p-6 mb-6">
                <h2 className="font-medium text-base mb-4">Advanced settings</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                        <Label htmlFor="minCartValue" className="font-normal text-sm mb-1">
                            Minimum Cart Value
                        </Label>
                        <Input
                            id="minCartValue"
                            placeholder="Enter"
                            value={formData.minCartValue}
                            onChange={(e) => handleChange("minCartValue", e.target.value)}
                        />
                        <span className="text-[red]">{errors?.minCartValue}</span>
                    </div>
                    <div>
                        <Label htmlFor="maxDiscountAmount" className="font-normal text-sm mb-1">
                            Maximum Discount Amount
                        </Label>
                        <Input
                            id="maxDiscountAmount"
                            placeholder="Enter"
                            value={formData.maxDiscountAmount}
                            onChange={(e) => handleChange("maxDiscountAmount", e.target.value)}
                        />
                    </div>
                    <div>
                        <Label className="font-normal text-sm mb-1">Usage Limit (Total)</Label>
                        <Input
                            placeholder="Enter total limit"
                            value={formData.usageLimit.total}
                            onChange={(e) => handleChange("usageLimit.total", e.target.value)}
                        />
                    </div>
                    <div>
                        <Label className="font-normal text-sm mb-1">Usage Limit (Per User)</Label>
                        <Input
                            placeholder="Enter per user limit"
                            value={formData.usageLimit.perUser}
                            onChange={(e) => handleChange("usageLimit.perUser", e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-8 mb-6">
                    <div className="flex items-center gap-2">
                        <Switch
                            id="firstOrderOnly"
                            checked={formData.firstOrderOnly}
                            onCheckedChange={(value) => handleChange("firstOrderOnly", value)}
                        />
                        <Label htmlFor="firstOrderOnly" className="font-normal text-sm mb-1">
                            First Order Only
                        </Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Switch id="isActive" checked={formData.isActive} onCheckedChange={(value) => handleChange("isActive", value)} />
                        <Label htmlFor="isActive" className="font-normal text-sm mb-1">
                            Active/Inactive
                        </Label>
                    </div>
                </div>

                {/* New section for brand, category, product selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <Label className="font-normal text-sm mb-1">Select Brands</Label>
                        <Selected
                            isMulti
                            options={brandOptions}
                            value={selectedBrands}
                            onChange={handleBrandChange}
                            placeholder="Select brands..."
                            styles={customStyles}
                            className="react-select-container"
                            classNamePrefix="react-select"
                        />
                    </div>
                    <div>
                        <Label className="font-normal text-sm mb-1">Select Categories</Label>
                        <Selected
                            isMulti
                            options={categoryOptions}
                            value={selectedCategories}
                            onChange={handleCategoryChange}
                            placeholder="Select categories..."
                            styles={customStyles}
                            className="react-select-container"
                            classNamePrefix="react-select"
                        />
                    </div>
                    <div>
                        <Label className="font-normal text-sm mb-1">Select Products</Label>
                        <Selected
                            isMulti
                            options={productOptions}
                            value={selectedProducts}
                            onChange={handleProductChange}
                            placeholder="Select products..."
                            styles={customStyles}
                            className="react-select-container"
                            classNamePrefix="react-select"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}