import { Button } from "@/components/ui/button";
import moment from "moment";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { RefreshCw, Plus, Eye, Edit, MoreHorizontal, Package } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import SortAndFilter from "@/components/product/SortAndFilter";
import toast from "react-hot-toast";
import { getAllProducts, setDealOfTheDayProduct, toggleIsActive, ToggleIsFeatured } from "@/api/productApi";
import SearchInput from "@/components/common/SearchBox";
import { Switch } from "@/components/ui/switch";
import { Star as StarIcon, Zap as ZapIcon } from "lucide-react";
import Pagination from "@/components/common/Pagination";
import ImageEditModal from "@/components/common/ImageEditModal";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { setAllProducts, toggleFeatured, setDealOfTheDay, toggleStatus } from "@/redux/slices/productSlice";
import EditBasicDetails from "@/components/product/EditBasicDetails";

export default function Products() {
    const [page, setPage] = useState(1);
    // const [products, setProducts] = useState<Record<string, any>[]>([]);
    const [limit] = useState(10);
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [activeTab, setActiveTab] = useState("all");
    const [totalCount, setTotalCount] = useState(0);
    const [sortBy, setSortBy] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [filters, setFilters] = useState({ isFeatured: false, isFreeShipping: false });
    const [imageModalOpen, setImageModalOpen] = useState(false);
    const [productId, setProuductId] = useState("");
    const products = useSelector((data: RootState) => data?.product?.products);
    const dispatch = useDispatch();
    const [basicDetailsModal,setBasicDetailsModal] = useState(false);
    const [selectedProduct,setSelectedProduct] = useState();
    const [variantsModalOpen,setVarianstModalOpen]= useState(false)

    const statusOptions = [
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "inActive", label: "Inactive" },
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const filter = {
                    search,
                    page,
                    status: activeTab,
                    isFeatured: filters?.isFeatured,
                    isFreeShipping: filters?.isFreeShipping,
                    sort: sortOrder,
                    sortBy,
                };
                const res = await getAllProducts(filter);
                dispatch(setAllProducts(res?.data?.products));
                setTotalCount(res?.data?.totalCount);
            } catch (error) {
                toast.error(error as string);
            }
        };
        fetchData();
    }, [search, page, activeTab, filters, sortBy, sortOrder]);

    const handleIsFeatured = async (id: any) => {
        try {
            const res = await ToggleIsFeatured(id);
            dispatch(toggleFeatured(id));
        } catch (error) {
            toast.error(error as string);
        }
    };
    const handleDealOfTheDay = async (id: any, checked: boolean) => {
        if (!checked) {
            toast.error("Already set as deal of the day");
            return;
        }
        try {
            const res = await setDealOfTheDayProduct(id);
            if (res?.success) {
                toast.success(res?.message);
                dispatch(setDealOfTheDay(id));
            }
        } catch (error: any) {
            toast.error(error as string)
        }
    };
    const handleIsActive = async (id:any) => {
       
        try {
            const res = await toggleIsActive(id);
            if(res?.success){
                dispatch(toggleStatus(id))
            }
            
        } catch (error: any) {
            toast.error(error as string)
        }
    };

    return (
        <div className="w-full space-y-6">
            {/* Header Section */}
            <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
                        <p className="text-gray-600 mt-1">Manage your product catalog and inventory</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button onClick={() => location.reload()} variant="outline" size="sm" className="bg-white border-gray-200 hover:bg-gray-50">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Refresh
                        </Button>
                        <Button
                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
                            onClick={() => navigate("/products/add")}
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Product
                        </Button>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}

            {/* Search Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Search Bar */}
                    <SearchInput setSearch={setSearch} />
                    <div className="">
                        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
                            <div className="px-6 pt-4">
                                <div className="relative">
                                    <div className="overflow-x-auto pb-2 -mb-2">
                                        <TabsList className="h-auto flex-wrap sm:flex-nowrap bg-gray-100 p-1">
                                            {statusOptions.map((status) => (
                                                <TabsTrigger
                                                    key={status.value}
                                                    value={status.value}
                                                    className="px-4 py-2 whitespace-nowrap text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm rounded-md"
                                                >
                                                    {status.label}
                                                </TabsTrigger>
                                            ))}
                                        </TabsList>
                                    </div>
                                </div>
                            </div>
                        </Tabs>
                    </div>
                    <SortAndFilter
                        filters={filters}
                        setFilters={setFilters}
                        setSortOrder={setSortOrder}
                        order={sortOrder}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                    />
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gray-50 hover:bg-gray-50">
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Product</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Category</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Stock</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Price</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Status</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Created Date</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Deal of the day</TableHead>
                            <TableHead className="font-semibold text-gray-700 border-r border-gray-200">Featured</TableHead>
                            <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products?.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center py-8">
                                    <div className="flex flex-col items-center">
                                        <Package className="h-12 w-12 text-gray-400 mb-2" />
                                        <p className="text-gray-600">No products found.</p>
                                        <Button variant="outline" className="mt-2" onClick={() => navigate("/products/add")}>
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add your first product
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            products?.map((product: any) => (
                                <TableRow key={product._id} className="hover:bg-gray-50 transition-colors">
                                    <TableCell className="border-r border-gray-200">
                                        <div className="flex items-center">
                                            <img
                                                src={product?.thumbnail}
                                                alt={product?.name}
                                                className="mr-3 h-12 w-12 object-cover border rounded-lg border-gray-200 cursor-pointer hover:scale-105 hover:shadow-lg transition-all"
                                                onClick={() => {
                                                    setImageModalOpen(true);
                                                    setProuductId(product?._id);
                                                }}
                                            />
                                            <div>
                                                <p className="font-medium text-gray-900">{product?.name}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="border-r border-gray-200">
                                        <div className="flex items-center">
                                            <span className="text-sm">{product?.category}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="border-r border-gray-200">
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="text-center">
                                                <span className="text-xs text-gray-500 block">{product?.baseInventory?.stock}</span>
                                                {/* <span className="font-medium">{product?.stock.onHand || 0}</span> */}
                                            </div>
                                            {/* <div className="text-center">
                                                <span className="text-xs text-gray-500 block">Min</span>
                                                <span className="font-medium">{product?.stock?.min || 0}</span>
                                            </div>
                                            <div className="text-center">
                                                <span className="text-xs text-gray-500 block">Max</span>
                                                <span className="font-medium">{product?.stock?.max || 0}</span>
                                            </div> */}
                                        </div>
                                    </TableCell>
                                    <TableCell className="border-r border-gray-200">
                                        <div className="space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-gray-500">Min</span>
                                                <span className="font-medium text-green-600">${product?.minPrice || 0}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-gray-500">Max</span>
                                                <span className="font-medium text-blue-600">${product?.maxPrice || 0}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="border-r border-gray-200">
                                        <div className="flex items-center gap-3">
                                            <span className={`text-sm font-medium ${product?.isActive ? "text-green-600" : "text-red-600"}`}>
                                                {product?.isActive ? "Active" : "Inactive"}
                                            </span>
                                            <Switch onCheckedChange={()=>handleIsActive(product?._id)} checked={!!product?.isActive} />
                                        </div>
                                    </TableCell>

                                    <TableCell className="border-r border-gray-200">
                                        <div className="flex items-center">
                                            <span className="text-sm">{moment(product?.createdAt).format("MMM DD, YYYY")}</span>
                                        </div>
                                    </TableCell>

                                    <TableCell className="border-r border-gray-200">
                                        <div className="flex items-center justify-center gap-2">
                                            <div className={`relative flex items-center`}>
                                                <Switch
                                                    checked={!!product?.isDealOfTheDay}
                                                    onCheckedChange={(checked) => handleDealOfTheDay(product?._id, checked)}
                                                    className={
                                                        !!product?.isDealOfTheDay
                                                            ? "bg-gradient-to-r from-orange-400 to-orange-600 shadow-[0_0_8px_2px_rgba(251,146,60,0.4)] border-orange-500"
                                                            : "bg-gray-200"
                                                    }
                                                    style={{ width: "2.5rem", height: "1.5rem" }}
                                                />
                                                {!!product?.isDealOfTheDay && (
                                                    <ZapIcon className="absolute left-1.5 top-1/2 -translate-y-1/2 text-white w-3 h-3 pointer-events-none" />
                                                )}
                                            </div>
                                            <span
                                                className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                                    product?.isDealOfTheDay ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-500"
                                                }`}
                                            >
                                                Deal
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="border-r border-gray-200">
                                        <div className="flex items-center justify-center gap-2">
                                            <div className={`relative flex items-center`}>
                                                <Switch
                                                    checked={!!product?.isFeatured}
                                                    onCheckedChange={() => handleIsFeatured(product?._id)}
                                                    className={
                                                        !!product?.isFeatured
                                                            ? "bg-gradient-to-r from-yellow-300 to-yellow-500 shadow-[0_0_8px_2px_rgba(253,224,71,0.4)] border-yellow-400"
                                                            : "bg-gray-200"
                                                    }
                                                    style={{ width: "2.5rem", height: "1.5rem" }}
                                                />
                                                {!!product?.isFeatured && (
                                                    <StarIcon className="absolute left-1.5 top-1/2 -translate-y-1/2 text-yellow-600 w-3 h-3 pointer-events-none" />
                                                )}
                                            </div>
                                            <span
                                                className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                                    product?.isFeatured ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500"
                                                }`}
                                            >
                                                Featured
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Eye className="h-4 w-4 mr-2" />
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={()=>{setSelectedProduct(product);setBasicDetailsModal(true)}}>
                                                    <Edit className="h-4 w-4 mr-2" />
                                                    Edit Basic Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={()=>{navigate(`/product/edit-variant/${product?._id}`)}}>
                                                    <Edit className="h-4 w-4 mr-2" />
                                                    Edit Variants
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination */}

            <div className="flex justify-end mt-4">
                <Pagination page={page} total={totalCount} pageSize={limit} onPageChange={setPage} />
            </div>

            {imageModalOpen && <ImageEditModal onOpenChange={setImageModalOpen} productId={productId} />}

            {basicDetailsModal&&<EditBasicDetails selectedProduct={selectedProduct} open={basicDetailsModal} setOpen={setBasicDetailsModal}/>}
        </div>
    );
}
