import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  Settings2,
} from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { useOrderService } from "@/store/useOrders";
export default function Orders() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const { useGetOrders } = useOrderService();

  const { data, isLoading, isError } = useGetOrders({
    page,
    limit,
  });

  const orders = data?.orders || [];
  const totalCount = data?.total || 0;
  const totalPages = data?.pages || 1;

  const [activeTab, setActiveTab] = useState("all");

  const statusOptions = [
    { value: "all", label: "All" },
    { value: "unfullfilled", label: "Unfullfilled" },
    { value: "processing", label: "Processing" },
    { value: "shipped", label: "Shipped" },
    { value: "out-for-delivery", label: "Out for Delivery" },
    { value: "delivered", label: "Delivered" },
    { value: "returned", label: "Returned" },
    { value: "cancelled", label: "Cancelled" },
    { value: "failed", label: "Failed" },
  ];
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return "bg-[#E5FFED] text-[#0C9B3C]";
      case "pending":
        return "bg-[#FFF7E6] text-[#D48806]";
      case "return_requested":
        return "bg-[#FFF2E8] text-[#D4380D]";
      case "shipped":
        return "bg-[#E6FFFB] text-[#08979C]";
      case "processing":
        return "bg-[#E6F4FF] text-[#096DD9]";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="w-full">
      <Tabs
        defaultValue="all"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <div className="relative">
          <div className="overflow-x-auto pb-2 -mb-2">
            <TabsList className="h-auto flex-wrap sm:flex-nowrap ">
              {statusOptions.map((status) => (
                <TabsTrigger
                  key={status.value}
                  value={status.value}
                  className="px-3 py-1.5 whitespace-nowrap text-sm"
                >
                  {status.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>
      </Tabs>
      <div className="flex items-start justify-between py-4 ">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-[#4E575C]">
            Total Orders
          </span>
          <span className="text-sm  text-[#09090B]">{totalCount}</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Filter <Settings2 className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline">
            Sort <ArrowDownWideNarrow className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="border-r"> Order ID</TableHead>
              <TableHead className="border-r">Date & Time</TableHead>
              <TableHead className="border-r">Customer</TableHead>
              <TableHead className="border-r">Items</TableHead>
              <TableHead className="border-r">Total</TableHead>
              <TableHead className="border-r">Payment Status</TableHead>
              <TableHead className="border-r">Order Status</TableHead>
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
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  No results.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((i: any) => (
                <TableRow key={i?._id}>
                  <TableCell className="border-r">{i?.orderNumber}</TableCell>
                  <TableCell className="border-r">
                    {moment(i.createdAt).format("YYYY-MM-DD")}
                  </TableCell>
                  <TableCell className="border-r">{i?.userId?.name}</TableCell>
                  <TableCell className="border-r">
                    item {i?.items?.length}
                  </TableCell>
                  <TableCell className="border-r">{i?.totalAmount}</TableCell>
                  <TableCell className="border-r">
                    <span
                      className={`text-[12px] rounded-4xl px-2 py-1 lowercase ${getStatusColor(
                        i?.paymentDetails?.paymentStatus
                      )}`}
                    >
                      {i?.paymentDetails?.paymentStatus}
                    </span>
                  </TableCell>
                  <TableCell className="border-r">
                    <span
                      className={`text-[12px] rounded-4xl px-2 py-1 lowercase ${getStatusColor(
                        i?.orderStatus
                      )}`}
                    >
                      {i?.orderStatus}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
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
  );
}
