import DeleteReasonModal from "@/components/DeleteReasonModal";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCollectionService } from "@/store/useCollection";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, PenLine, Settings2, Trash2, Folder } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Collections() {
    const navigate = useNavigate();
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    // --- Filter/Sort State ---
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [sort, setSort] = useState("-createdAt");
    const { useGetCollections, useDeleteCollection } = useCollectionService();

    // Build params only with non-empty filters
    const params: any = { page, limit };
    if (search.trim() !== "") params.search = search;
    if (filterType) params.type = filterType;
    if (filterStatus) params.status = filterStatus;
    if (sort) params.sort = sort;

    const { data, isLoading, isError } = useGetCollections(params);
    const { mutate: deleteCollection } = useDeleteCollection();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
    const collections = data?.data.docs || [];
    const pagination = data?.data || {};
    const totalCount = pagination.totalDocs || 0;
    const totalPages = pagination.totalPages || 1;
    const handleDeleteConfirm = (reason: string) => {
        if (deleteTarget) {
            deleteCollection({ id: deleteTarget, deletionReason: reason });
        }
        setDeleteModalOpen(false);
        setDeleteTarget(null);
    };
    return (
        <div className="w-full space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-2">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Collections</h1>
                    <p className="text-gray-600 mt-2 text-lg">Manage your product collections and groupings</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4 border-t-4 border-blue-400">
                        <Folder className="h-8 w-8 text-blue-500" />
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Collections</p>
                            <p className="text-2xl font-bold text-gray-900">{totalCount}</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Filter & Sort Bar */}
            <div className="flex flex-wrap gap-6 items-end bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 mb-6 border border-blue-100">
                <div className="flex flex-col min-w-[180px]">
                    <span className="text-xs font-semibold text-blue-900 mb-1">Search</span>
                    <input className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm placeholder:text-gray-400" placeholder="Search by title or handle..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex flex-col min-w-[140px]">
                    <span className="text-xs font-semibold text-blue-900 mb-1">Type</span>
                    <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={filterType} onChange={e => setFilterType(e.target.value)}>
                        <option value="">All</option>
                        <option value="custom">Custom</option>
                        <option value="smart">Smart</option>
                    </select>
                </div>
                <div className="flex flex-col min-w-[140px]">
                    <span className="text-xs font-semibold text-blue-900 mb-1">Status</span>
                    <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                        <option value="">All</option>
                        <option value="active">Active</option>
                        <option value="archived">Archieved</option>
                    </select>
                </div>
                <div className="flex flex-col min-w-[160px]">
                    <span className="text-xs font-semibold text-blue-900 mb-1">Sort</span>
                    <select className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm" value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="-createdAt">Newest First</option>
                        <option value="createdAt">Oldest First</option>
                        <option value="title">Title (A-Z)</option>
                        <option value="-title">Title (Z-A)</option>
                    </select>
                </div>
                <div className="flex flex-col justify-end min-w-[180px] ml-auto">
                    <Button
                        variant="outline"
                        className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 hover:shadow-lg border-0 rounded-lg px-6 py-2 font-semibold text-base transition-all shadow-md"
                        onClick={() => {
                            navigate("/collections/add");
                        }}
                    >
                        Create new Collection
                    </Button>
                </div>
            </div>
            {/* Table Section */}
            <div className="rounded-2xl border border-blue-100 bg-white shadow-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gradient-to-r from-blue-50 to-blue-100">
                            <TableHead className="border-r font-bold text-gray-700">Collection Name</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Type</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Status</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Visibility</TableHead>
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
                                    Failed to load collections.
                                </TableCell>
                            </TableRow>
                        ) : collections.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-8">
                                    No results.
                                </TableCell>
                            </TableRow>
                        ) : (
                            collections.map((collection: any, idx: number) => (
                                <TableRow key={collection._id} className={`transition-all ${idx % 2 === 0 ? 'bg-white' : 'bg-blue-50/40'} hover:scale-[1.01] hover:shadow-md`}>
                                    <TableCell className="border-r capitalize text-base font-semibold text-gray-900">{collection.title}</TableCell>
                                    <TableCell className="border-r capitalize text-base text-gray-700">{collection.collection_type || "-"}</TableCell>
                                    <TableCell className="border-r">
                                        <span className={`text-xs font-semibold px-3 py-1 rounded-full transition-all ${collection.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}>{collection.status === "active" ? "Active" : "Archived"}</span>
                                    </TableCell>
                                    <TableCell className="border-r capitalize text-base text-gray-700">{collection.visibility || "-"}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-row items-center gap-x-2">
                                            <PenLine
                                                onClick={() => {
                                                    navigate(`/collections/add`, {
                                                        state: collection._id,
                                                    });
                                                }}
                                                className="h-5 w-5 cursor-pointer text-blue-600 hover:scale-110 hover:text-blue-800 transition-all"
                                                strokeWidth={1.5}
                                            />
                                            <Trash2
                                                onClick={() => {
                                                    setDeleteTarget(collection._id);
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
            <DeleteReasonModal
                open={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
                data={"collection"}
            />
        </div>
    );
}
