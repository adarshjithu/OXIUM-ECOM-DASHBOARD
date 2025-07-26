import AddAttribute from "@/components/AddAttribute";
import DeleteReasonModal from "@/components/DeleteReasonModal";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAttributeService } from "@/store/useAttribute";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, PenLine, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";

export default function Attributes() {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [addAttributeOpen, setAddAttributeOpen] = useState(false);
    const [editAttributeId, setEditAttributeId] = useState<string | null>(null);
    const { useGetAttributes, useDeleteAttribute, useEditAttribute, useGetAttributeById } = useAttributeService();
    const { mutate: editAttribute } = useEditAttribute();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [isActive, setIsActive] = useState("");
    const [isGlobal, setIsGlobal] = useState("");
    const [isVariantAttribute, setIsVariantAttribute] = useState("");
    const [isDeleted, setIsDeleted] = useState("");
    const params: any = { page, limit };
    isActive == "true" ? (params.isActive = true) : isActive == "false" ? (params.isActive = false) : "";
    isGlobal == "true" ? (params.isGlobal = true) : isGlobal == "false" ? (params.isGlobal = false) : "";
    isVariantAttribute == "true" ? (params.isVariantAttribute = true) : isVariantAttribute == "false" ? (params.isVariantAttribute = false) : "";
    isDeleted == "true" ? (params.isDeleted = true) : isDeleted == "false" ? (params.isDeleted = false) : "";
    search !== "" ? (params.search = search) : "";

    const { data, isLoading, isError } = useGetAttributes(params);
    const { data: editAttributeData } = useGetAttributeById(editAttributeId || "");
    const { mutate: deleteAttribute } = useDeleteAttribute();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
    const attributes = data?.data || [];
    const totalCount = data?.count || 0;
    const totalPages = data?.totalPages || 1;
    const handleDeleteConfirm = (reason: string) => {
        if (deleteTarget) {
            deleteAttribute({ id: deleteTarget, deletionReason: reason });
        }
        setDeleteModalOpen(false);
        setDeleteTarget(null);
    };
    const contentOpacity = addAttributeOpen ? "opacity-50 pointer-events-none" : "";
    return (
        <div className="w-full">
            <div className={`transition-opacity duration-300  ${contentOpacity} `}>
                {/* Add Attribute Button at the top */}
                <div className="flex justify-end mb-4">
                    <Button
                        variant="outline"
                        className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
                        onClick={() => setAddAttributeOpen(true)}
                    >
                        Add Attribute
                    </Button>
                </div>
                {/* Filter Bar */}
                <div className="flex flex-wrap gap-6 items-end bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 mb-6 border border-blue-100">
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
                        <span className="text-xs font-semibold text-blue-900 mb-1">Category</span>
                        <input
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm"
                            placeholder="Category ID..."
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col min-w-[120px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Active</span>
                        <select
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm"
                            value={isActive}
                            onChange={(e) => setIsActive(e.target.value)}
                        >
                            <option value="">All</option>
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>
                    <div className="flex flex-col min-w-[120px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Global</span>
                        <select
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm"
                            value={isGlobal}
                            onChange={(e) => setIsGlobal(e.target.value)}
                        >
                            <option value="">All</option>
                            <option value="true">Global</option>
                            <option value="false">Not Global</option>
                        </select>
                    </div>
                    <div className="flex flex-col min-w-[120px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Variant Attribute</span>
                        <select
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm"
                            value={isVariantAttribute}
                            onChange={(e) => setIsVariantAttribute(e.target.value)}
                        >
                            <option value="">All</option>
                            <option value="true">Yes</option>
                            <option value="false">No</option>
                        </select>
                    </div>
                    <div className="flex flex-col min-w-[120px]">
                        <span className="text-xs font-semibold text-blue-900 mb-1">Deleted</span>
                        <select
                            className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all shadow-sm"
                            value={isDeleted}
                            onChange={(e) => setIsDeleted(e.target.value)}
                        >
                            <option value="">All</option>
                            <option value="true">Deleted</option>
                            <option value="false">Not Deleted</option>
                        </select>
                    </div>
                    {/* Remove sort dropdown here */}
                    <div className="flex flex-col justify-end min-w-[180px] ml-auto">
                        {/* Remove Add Attribute button from inside filter bar */}
                    </div>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border-r">Name</TableHead>
                                <TableHead className="border-r">Values</TableHead>
                                <TableHead className="border-r">Global</TableHead>
                                <TableHead className="border-r">Variant</TableHead>
                                <TableHead className="border-r">Active</TableHead>
                                <TableHead className="border-r">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center">
                                        Loading...
                                    </TableCell>
                                </TableRow>
                            ) : isError ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center text-red-500">
                                        Failed to load attributes
                                    </TableCell>
                                </TableRow>
                            ) : attributes.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center">
                                        No results.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                attributes.map((i: any) => (
                                    <TableRow key={i._id}>
                                        <TableCell className="border-r">{i.name}</TableCell>
                                        <TableCell className="border-r">{i.values?.map((val: any) => val).join(",")}</TableCell>
                                        <TableCell className="border-r">
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="isGlobal"
                                                    checked={i.isGlobal}
                                                    onChange={() =>
                                                        editAttribute({
                                                            id: i._id,
                                                            data: { isGlobal: !i.isGlobal },
                                                        })
                                                    }
                                                    className="sr-only peer"
                                                />
                                                <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                                                <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                                            </label>
                                        </TableCell>

                                        <TableCell className="border-r">
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="isVariantAttribute"
                                                    checked={i.isVariantAttribute}
                                                    onChange={() =>
                                                        editAttribute({
                                                            id: i._id,
                                                            data: {
                                                                isVariantAttribute: !i.isVariantAttribute,
                                                            },
                                                        })
                                                    }
                                                    className="sr-only peer"
                                                />
                                                <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                                                <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                                            </label>
                                        </TableCell>
                                        <TableCell className="border-r">
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="isActive"
                                                    checked={i.isActive}
                                                    onChange={() =>
                                                        editAttribute({
                                                            id: i._id,
                                                            data: {
                                                                isActive: !i.isActive,
                                                            },
                                                        })
                                                    }
                                                    className="sr-only peer"
                                                />
                                                <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                                                <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                                            </label>
                                        </TableCell>
                                        <TableCell className="border-r">
                                            <div className="flex flex-row items-center  gap-x-2">
                                                <PenLine
                                                    className="h-4 w-4 cursor-pointer"
                                                    strokeWidth={1.25}
                                                    onClick={() => {
                                                        setEditAttributeId(i._id);
                                                        setAddAttributeOpen(true);
                                                    }}
                                                />
                                                <Trash2
                                                    onClick={() => {
                                                        setDeleteTarget(i._id);
                                                        setDeleteModalOpen(true);
                                                    }}
                                                    className="h-4 w-4 cursor-pointer text-[#C51F1F]"
                                                    strokeWidth={1.25}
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
                    data={"attribute"}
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
            {addAttributeOpen && (
                <div className="fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-white rounded-l-lg shadow-lg overflow-y-auto">
                    <AddAttribute
                        onClose={() => {
                            setAddAttributeOpen(false);
                            setEditAttributeId(null);
                        }}
                        initialData={editAttributeData?.data}
                        isEdit={!!editAttributeId}
                    />
                </div>
            )}
        </div>
    );
}
