import DeleteReasonModal from "@/components/DeleteReasonModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCouponService } from "@/store/useCoupon";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, PenLine, Settings2, Trash2 } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { useNavigate } from "react-router";
export default function Discount() {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const navigate = useNavigate();
    const { useGetCoupons, useDeleteCoupon, usePatchCoupon } = useCouponService();
    const { mutate: patchCoupon } = usePatchCoupon();
    const [selectedCouponId,setSelectedCouponId] =  useState('')

    const { data, isLoading, isError } = useGetCoupons({
        page,
        limit,
    });
    const { mutate: deleteCoupon } = useDeleteCoupon();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
    const coupons = data?.coupons || [];
    const pagination = data?.pagination || {};
    const totalCount = pagination?.total || 0;
    const totalPages = Math.ceil(totalCount / limit);

    const handleDeleteConfirm = (reason: string) => {
        if (deleteTarget) {
            deleteCoupon({ id: deleteTarget, deletionReason: reason });
        }
        setDeleteModalOpen(false);
        setDeleteTarget(null);
    };

    return (
        <div className="w-full relative">
            <div className={`transition-opacity duration-300`}>
                <div className="flex items-start justify-between py-4 ">
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-[#4E575C]">Total Coupons</span>
                        <span className="text-sm  text-[#09090B]">{totalCount}</span>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline">
                            Filter <Settings2 className="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="outline">
                            Sort <ArrowDownWideNarrow className="ml-2 h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
                            onClick={() => navigate("/create-coupon/add")}
                        >
                            Add Coupon
                        </Button>
                    </div>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border-r">Code</TableHead>
                                <TableHead className="border-r">Discount Type</TableHead>
                                <TableHead className="border-r">Valid From</TableHead>
                                <TableHead className="border-r">Valid To</TableHead>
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
                                        Failed to load data
                                    </TableCell>
                                </TableRow>
                            ) : coupons.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center">
                                        No results.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                coupons.map((i: any) => (
                                    <TableRow key={i?._id}>
                                        <TableCell className="border-r">{i?.code}</TableCell>
                                        <TableCell className="border-r">{i?.discountType}</TableCell>
                                        <TableCell className="border-r">{moment(i?.validFrom).format("YYYY-MM-DD")}</TableCell>
                                        <TableCell className="border-r">{moment(i?.validTill).format("YYYY-MM-DD")}</TableCell>
                                        <TableCell className="border-r">
                                            <div className="flex flex-row items-center  gap-x-2">
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        name="isActive"
                                                        checked={i.isActive}
                                                        onChange={() =>
                                                            patchCoupon({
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
                                                        
                                                        navigate(`/create-coupon/${i?._id}`, { state: i });
                                                    }}
                                                    className="h-4 w-4 cursor-pointer"
                                                    strokeWidth={1.25}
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
                <DeleteReasonModal open={deleteModalOpen} data={"coupon"} onClose={() => setDeleteModalOpen(false)} onConfirm={handleDeleteConfirm} />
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
        </div>
    );
}
