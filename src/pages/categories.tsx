import AddCategory from "@/components/AddCategory";
import DeleteReasonModal from "@/components/DeleteReasonModal";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCategoriesService } from "@/store/useCategories";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, PenLine, Settings2, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function Categories() {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [editCategoryId, setEditCategoryId] = useState<string | null>(null);
    const [addCategoryOpen, setAddCategoryOpen] = useState(false);
    const { useGetCategories, useDeleteCategory, usePatchCategory, useGetCategoryById } = useCategoriesService();
    const { mutate: patchCategory } = usePatchCategory();
    // --- Filter/Sort State ---
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState(""); // "", "true", "false"
    const [filterParent, setFilterParent] = useState("");
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");
    // Fetch all categories for parent dropdown
    const { data: allCategories } = useGetCategories({ page: 1, limit: 1000 });
    // Main categories query
    const { data, isLoading, isError } = useGetCategories({
        page,
        limit,
        search,
        isActive: filterStatus === "" ? undefined : filterStatus === "true",
        parentCategoryId: filterParent || undefined,
        sortBy,
        sortOrder,
    });
    const { data: editCategoryData } = useGetCategoryById(editCategoryId || "");
    const { mutate: deleteCategory } = useDeleteCategory();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
    const categories = data?.data || [];
    const pagination = data?.pagination || {};
    const totalCount = pagination.total || 0;
    const totalPages = pagination.totalPages || 1;

    const handleDeleteConfirm = (reason: string) => {
        if (deleteTarget) {
            deleteCategory({ id: deleteTarget, deletionReason: reason });
        }
        setDeleteModalOpen(false);
        setDeleteTarget(null);
    };
    const contentOpacity = addCategoryOpen ? "opacity-50 pointer-events-none" : "";
    return (
        <div className="w-full">
            <div className={`transition-opacity duration-300 ${contentOpacity}`}>    
                {/* Header Section */}
                <div className="flex items-center justify-between py-6 px-2 md:px-0">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Categories</h1>
                        <p className="text-gray-500 mt-1 text-base">Manage your product categories and hierarchy</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-xs font-medium text-gray-500">Total Categories</span>
                        <span className="text-2xl font-bold text-blue-700 bg-blue-50 rounded-lg px-4 py-1 mt-1 shadow-sm">{totalCount}</span>
                    </div>
                </div>
                {/* Filter & Sort Bar */}
                <div className="flex flex-wrap gap-6 items-end bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 mb-6 border border-blue-100">
                    <div className="flex flex-col min-w-[180px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Search</span>
                        <input className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm placeholder:text-gray-400" placeholder="Search by name..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="flex flex-col min-w-[140px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Status</span>
                        <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                            <option value="">All</option>
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>
                    <div className="flex flex-col min-w-[200px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Parent Category</span>
                        <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={filterParent} onChange={e => setFilterParent(e.target.value)}>
                            <option value="">All</option>
                            {allCategories?.data?.map((cat: any) => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col min-w-[160px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Sort By</span>
                        <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="createdAt">Created At</option>
                            <option value="name">Name</option>
                            <option value="isActive">Status</option>
                        </select>
                    </div>
                    <div className="flex flex-col min-w-[120px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Order</span>
                        <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                            <option value="desc">Descending</option>
                            <option value="asc">Ascending</option>
                        </select>
                    </div>
                    <div className="flex flex-col justify-end min-w-[140px]">
                        <Button
                            variant="outline"
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 hover:shadow-lg border-0 rounded-lg px-6 py-2 font-semibold text-base transition-all shadow-md"
                            onClick={() => setAddCategoryOpen(true)}
                        >
                            Add Category
                        </Button>
                    </div>
                </div>
                {/* Table Section */}
                <div className="rounded-2xl border border-blue-100 bg-white shadow-xl overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gradient-to-r from-blue-50 to-blue-100">
                                <TableHead className="border-r font-bold text-gray-700">Category Name</TableHead>
                                <TableHead className="border-r font-bold text-gray-700">Parent Category</TableHead>
                                <TableHead className="border-r font-bold text-gray-700">Status</TableHead>
                                <TableHead className="border-r font-bold text-gray-700">Image</TableHead>
                                <TableHead className="font-bold text-gray-700">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8">
                                        Loading...
                                    </TableCell>
                                </TableRow>
                            ) : isError ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8 text-red-500">
                                        Failed to load categories.
                                    </TableCell>
                                </TableRow>
                            ) : categories.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8">
                                        No results.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                categories.map((category: any, idx: number) => (
                                    <TableRow key={category._id} className={`transition-all ${idx % 2 === 0 ? 'bg-white' : 'bg-blue-50/40'} hover:scale-[1.01] hover:shadow-md`}>
                                        <TableCell className="border-r text-base font-semibold text-gray-900">{category.name}</TableCell>
                                        <TableCell className="border-r text-base text-gray-700">{category.parentCategory || "-"}</TableCell>
                                        <TableCell className="border-r">
                                            <span className={`text-xs font-semibold px-3 py-1 rounded-full transition-all ${category.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}>{category.isActive ? "Active" : "Inactive"}</span>
                                        </TableCell>
                                        <TableCell className="border-r">
                                            {category.image ? (
                                                <img src={category.image} alt={category.name} className="rounded-xl border shadow w-14 h-14 object-cover" />
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-row items-center gap-x-2">
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        name="isActive"
                                                        checked={category.isActive}
                                                        onChange={() =>
                                                            patchCategory({
                                                                id: category._id,
                                                                data: { isActive: !category.isActive },
                                                            })
                                                        }
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                                                    <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                                                </label>
                                                <PenLine
                                                    onClick={() => {
                                                        setEditCategoryId(category._id || "");
                                                        setAddCategoryOpen(true);
                                                    }}
                                                    className="h-5 w-5 cursor-pointer text-blue-600 hover:scale-110 hover:text-blue-800 transition-all"
                                                    strokeWidth={1.5}
                                                />
                                                <Trash2
                                                    onClick={() => {
                                                        setDeleteTarget(category._id);
                                                        setDeleteModalOpen(true);
                                                    }}
                                                    className="h-5 w-5 cursor-pointer text-red-500 hover:scale-110 hover:text-red-700 transition-all"
                                                    strokeWidth={1.5}
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
                <DeleteReasonModal
                    open={deleteModalOpen}
                    onClose={() => setDeleteModalOpen(false)}
                    onConfirm={handleDeleteConfirm}
                    data={"category"}
                />
                <div className="flex items-center justify-end space-x-2 py-4">
                    <div className="space-x-2">
                        <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                            <ChevronLeft />
                        </Button>
                        <span className="text-xs px-2">
                            Page {page} of {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                        >
                            <ChevronRight />
                        </Button>
                    </div>
                </div>
            </div>
            {addCategoryOpen && (
                <div className="fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-white rounded-l-lg shadow-lg overflow-y-auto">
                    <AddCategory
                        onClose={() => {
                            setAddCategoryOpen(false);
                            setEditCategoryId(null);
                        }}
                        initialData={editCategoryData?.data}
                        isEdit={!!editCategoryId}
                    />
                </div>
            )}
        </div>
    );
}
