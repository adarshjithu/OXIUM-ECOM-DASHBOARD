import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useOrder } from "@/store/useOrder";
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  Settings2,
} from "lucide-react";
import { useState } from "react";

export default function Orders() {
  const { getOrders } = useOrder();
  const { data, isLoading, isError } = getOrders();
  const orders = data?.data || [];
  const totalCount = data?.totalCount || 0;

  const [selectedRows, setSelectedRows] = useState<Record<string, boolean>>({});

  const selectedCount = Object.values(selectedRows).filter(Boolean).length;

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = () => {
    if (selectedCount === orders.length) {
      setSelectedRows({});
    } else {
      const newSelected: Record<string, boolean> = {};
      orders.forEach((order) => {
        newSelected[order.id] = true;
      });
      setSelectedRows(newSelected);
    }
  };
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
      <div className="flex items-start justify-between py-4 pt-7">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-[#4E575C]">
            Total Orders
          </span>
          <span className="text-xl  text-[#09090B]">24</span>{" "}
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
              <TableHead className="w-10 border-r text-center">
                <Checkbox
                  checked={selectedCount === orders.length && orders.length > 0}
                  onCheckedChange={toggleAll}
                  disabled={orders.length === 0}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead className="border-r">Order ID</TableHead>
              <TableHead className="border-r">Customer</TableHead>
              <TableHead className="border-r">Amount</TableHead>
              <TableHead className="border-r">Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-red-500">
                  Failed to load orders.
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  No results.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="py-2  border-r text-center">
                    <Checkbox
                      checked={!!selectedRows[order.id]}
                      onCheckedChange={() => toggleRow(order.id)}
                      aria-label={`Select order ${order.id}`}
                    />
                  </TableCell>
                  <TableCell className="border-r">{order.id}</TableCell>
                  <TableCell className="border-r">
                    {order.customerName}
                  </TableCell>
                  <TableCell className="border-r">
                    ${order.totalAmount.toFixed(2)}
                  </TableCell>
                  <TableCell className="border-r">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {new Date(order.date).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {selectedCount} of {totalCount}{" "}
          {totalCount === 1 ? "order" : "orders"} selected
        </div>
        <div className="space-x-2">
          <Button variant="outline" size="sm">
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="sm">
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
