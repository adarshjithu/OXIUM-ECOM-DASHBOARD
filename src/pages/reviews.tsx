import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ThumbsUp, ThumbsDown, Check, X, Clock, ChevronLeft, ChevronRight, ArrowDownWideNarrow, Settings2 } from "lucide-react";

import { useGetReviews, useUpdateReviewStatus } from "@/store/useReviews";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
const dummyUser = "https://tse3.mm.bing.net/th/id/OIP.UCL14P68pN74fd8s7TLgZwAAAA?pid=Api&P=0&h=180";

export default function ReviewListing() {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "approved":
                return (
                    <Badge variant="success" className="flex items-center gap-1 bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                        <Check size={14} className="text-emerald-600" /> Approved
                    </Badge>
                );
            case "rejected":
                return (
                    <Badge variant="destructive" className="flex items-center gap-1 bg-rose-100 text-rose-800 hover:bg-rose-100">
                        <X size={14} className="text-rose-600" /> Rejected
                    </Badge>
                );
            default:
                return (
                    <Badge variant="secondary" className="flex items-center gap-1 bg-amber-100 text-amber-800 hover:bg-amber-100">
                        <Clock size={14} className="text-amber-600" /> Pending
                    </Badge>
                );
        }
    };

    const { data } = useGetReviews({});
   const {mutate} = useUpdateReviewStatus()

   

    return (
        <div className="w-full relative">
            <div className="flex items-start justify-between py-4">
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-500">Total Reviews</span>
                    <span className="text-lg font-semibold text-indigo-700">{data?.reviews.length}</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="border-slate-300 hover:bg-indigo-50 hover:text-indigo-700">
                        Filter <Settings2 className="ml-2 h-4 w-4 text-indigo-600" />
                    </Button>
                    <Button variant="outline" className="border-slate-300 hover:bg-indigo-50 hover:text-indigo-700">
                        Sort <ArrowDownWideNarrow className="ml-2 h-4 w-4 text-indigo-600" />
                    </Button>
                </div>
            </div>

            <div className="rounded-md border border-slate-200">
                <Table>
                    <TableHeader className="bg-indigo-50">
                        <TableRow className="hover:bg-indigo-50">
                            <TableHead className="w-[200px] text-slate-700">User & Product</TableHead>
                            <TableHead className="text-slate-700">Review</TableHead>
                            <TableHead className="text-center text-slate-700">Rating</TableHead>
                            <TableHead className="text-center text-slate-700">Engagement</TableHead>
                            <TableHead className="text-center text-slate-700">Status</TableHead>
                            <TableHead className="text-right text-slate-700">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data?.reviews.map((review: any) => (
                            <TableRow key={review._id} className="hover:bg-indigo-50/50">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={review?.user?.profilePic || dummyUser}
                                            alt={review?.user?.name}
                                            className="w-10 h-10 rounded-full object-cover border-2 border-indigo-100"
                                        />
                                        <div>
                                            <div className="font-medium text-slate-800">{review?.user?.name}</div>
                                            <div className="text-sm text-slate-500">{review.product.name}</div>
                                            {review.verifiedPurchase && (
                                                <Badge variant="outline" className="mt-1 text-xs bg-indigo-50 text-indigo-700 border-indigo-200">
                                                    Verified Purchase
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="font-medium text-slate-800">{review.title}</div>
                                    <div className="text-sm text-slate-600 break-words whitespace-normal max-w-[50ch]">{review.comment}</div>

                                    {review.images.length > 0 && (
                                        <div className="flex gap-2 mt-2">
                                            {review.images.slice(0, 2).map((img, idx) => (
                                                <div key={idx} className="w-12 h-12 rounded-md overflow-hidden border border-slate-200">
                                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                                </div>
                                            ))}
                                            {review.images.length > 2 && (
                                                <div className="w-12 h-12 rounded-md bg-indigo-50 flex items-center justify-center text-xs text-indigo-700">
                                                    +{review.images.length - 2}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                        <span className="text-amber-600 font-medium">{review.rating}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex items-center justify-center gap-3">
                                        <div className="flex items-center gap-1 text-emerald-600">
                                            <ThumbsUp className="w-4 h-4" />
                                            <span>{review.likes.length}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-rose-600">
                                            <ThumbsDown className="w-4 h-4" />
                                            <span>{review.dislikes.length}</span>
                                        </div>
                                    </div>
                                    <div className="text-xs text-slate-500 mt-1">{review.helpfulCount} found helpful</div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        <Select value={review.status} onValueChange={(value) =>mutate({reviewId:review?._id,status:value}) }>
                                            <SelectTrigger className="w-[120px]">
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="approved">Approved</SelectItem>
                                                <SelectItem value="rejected">Rejected</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="text-sm text-slate-600">{formatDate(review.createdAt)}</div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="space-x-2">
                    <Button variant="outline" size="sm" className="border-slate-300 hover:bg-indigo-50 text-indigo-700" disabled>
                        <ChevronLeft />
                    </Button>
                    <span className="text-xs px-2 text-slate-600">Page 1 of 1</span>
                    <Button variant="outline" size="sm" className="border-slate-300 hover:bg-indigo-50 text-indigo-700" disabled>
                        <ChevronRight />
                    </Button>
                </div>
            </div>
        </div>
    );
}
