import AddBrand from "@/components/AddBrand";
import DeleteReasonModal from "@/components/DeleteReasonModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useBrandsService } from "@/store/useBrands";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, PenLine, Settings2, Trash2, Tag } from "lucide-react";
import moment from "moment";
import { useState } from "react";
export default function Brands() {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [editBrandId, setEditBrandId] = useState<string | null>(null);
    const [addBrandOpen, setAddBrandOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    const { useGetBrands, useDeleteBrand, usePatchBrand, useGetBrandById } = useBrandsService();
    const { mutate: patchBrand } = usePatchBrand();

    const params: any = { page, limit };
    if (search.trim() !== "") params.search = search;
    // Only send isActive as a boolean if a status is selected
    if (filterStatus) params.isActive = filterStatus === "active";
    const { data, isLoading, isError } = useGetBrands(params);
    const { data: editBrandData } = useGetBrandById(editBrandId || "");
    const { mutate: deleteBrand } = useDeleteBrand();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
    const brands = data?.data || [];
    const pagination = data?.pagination || {};
    const totalCount = pagination.totalCount || 0;
    const totalPages = pagination.totalPages || 1;

    const handleDeleteConfirm = (reason: string) => {
        if (deleteTarget) {
            deleteBrand({ id: deleteTarget, deletionReason: reason });
        }
        setDeleteModalOpen(false);
        setDeleteTarget(null);
    };

    const contentOpacity = addBrandOpen ? "opacity-50 pointer-events-none" : "";

    return (
        <div className="w-full space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-2">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Brands</h1>
                    <p className="text-gray-600 mt-2 text-lg">Manage your product brands and manufacturers</p>
                </div>
                <div className="flex-1 flex items-center gap-4 justify-end">
                    <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4 border-t-4 border-blue-400">
                        <Tag className="h-8 w-8 text-blue-500" />
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Brands</p>
                            <p className="text-2xl font-bold text-gray-900">{totalCount}</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Filter Bar */}
            <div className="flex flex-wrap items-end bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 mb-4 border border-blue-100">
                <div className="flex flex-wrap gap-6 flex-1">
                    <div className="flex flex-col min-w-[180px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Search</span>
                        <input
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm placeholder:text-gray-400"
                            placeholder="Search by name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col min-w-[140px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Status</span>
                        <select
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="">All</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>
                <div className="flex flex-col justify-end min-w-[180px] ml-auto">
                    <Button
                        variant="outline"
                        className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 hover:shadow-lg border-0 rounded-lg px-6 py-2 font-semibold text-base transition-all shadow-md"
                        onClick={() => setAddBrandOpen(true)}
                    >
                        Add Brand
                    </Button>
                </div>
            </div>
            {/* Table Section */}
            <div className="rounded-2xl border border-blue-100 bg-white shadow-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gradient-to-r from-blue-50 to-blue-100">
                            <TableHead className="border-r font-bold text-gray-700">Name</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Created At</TableHead>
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
                                    Failed to load data
                                </TableCell>
                            </TableRow>
                        ) : brands.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-8">
                                    No results.
                                </TableCell>
                            </TableRow>
                        ) : (
                            brands.map((i: any, idx: number) => (
                                <TableRow
                                    key={i?._id}
                                    className={`transition-all ${idx % 2 === 0 ? "bg-white" : "bg-blue-50/40"} hover:scale-[1.01] hover:shadow-md`}
                                >
                                    <TableCell className="border-r text-base font-semibold text-gray-900">{i.name}</TableCell>
                                    <TableCell className="border-r text-base text-gray-700">{moment(i.createdAt).format("YYYY-MM-DD")}</TableCell>
                                    <TableCell className="border-r">
                                        <span
                                            className={`text-xs font-semibold px-3 py-1 rounded-full transition-all ${
                                                i.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"
                                            }`}
                                        >
                                            {i.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="border-r">
                                        {i.logo ? (
                                            <img src={i.logo} alt={i.name} className="rounded-xl border shadow w-14 h-14 object-cover" />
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
                                                    checked={i.isActive}
                                                    onChange={() =>
                                                        patchBrand({
                                                            id: i._id,
                                                            data: { isActive: !i.isActive },
                                                        })
                                                    }
                                                    className="sr-only peer"
                                                />
                                                <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                                                <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                                            </label>
                                            <PenLine
                                                onClick={() => {
                                                    setEditBrandId(i._id);
                                                    setAddBrandOpen(true);
                                                }}
                                                className="h-5 w-5 cursor-pointer text-blue-600 hover:scale-110 hover:text-blue-800 transition-all"
                                                strokeWidth={1.5}
                                            />
                                            <Trash2
                                                onClick={() => {
                                                    setDeleteTarget(i._id);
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
            {/* Pagination */}
            <div className="flex justify-end mt-4">
                <div className="space-x-2">
                    <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                        <ChevronLeft />
                    </Button>
                    <span className="text-xs px-2">
                        Page {page} of {totalPages}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                        <ChevronRight />
                    </Button>
                </div>
            </div>
            <DeleteReasonModal open={deleteModalOpen} data={"brand"} onClose={() => setDeleteModalOpen(false)} onConfirm={handleDeleteConfirm} />
            {addBrandOpen && (
                <div className="fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-white rounded-l-lg shadow-lg overflow-y-auto">
                    <AddBrand
                        onClose={() => {
                            setAddBrandOpen(false);
                            setEditBrandId(null);
                        }}
                        initialData={editBrandData?.data}
                        isEdit={!!editBrandId}
                    />
                </div>
            )}
        </div>
    );
}
