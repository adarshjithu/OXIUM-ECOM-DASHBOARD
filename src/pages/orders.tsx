import React, { useState, useEffect, useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Edit, Eye, Search, Tally1Icon, Trash } from "lucide-react";
import moment from "moment";
import { getOrders, updateOrderStatus, updatePaymentStatus } from "@/api/orderApi";
import toast from "react-hot-toast";
import { OrderViewModal } from "@/components/modals/orderModal";
import { TableSkeleton } from "@/components/ui/TableSkeleton";
import ExcelExport from "@/components/order/ExcelExport";
import { useNavigate } from "react-router";

const getStatusColor = (status: string) => {
    switch (status) {
        case "PLACED":
            return "bg-blue-100 text-blue-700";
        case "SHIPPED":
            return "bg-purple-100 text-purple-700";
        case "DELIVERED":
            return "bg-green-100 text-green-700";
        case "CANCELLED":
            return "bg-red-100 text-red-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

const getPaymentStatusColor = (status: string) => {
    switch (status) {
        case "COMPLETED":
            return "bg-green-100 text-green-700";
        case "PENDING":
            return "bg-amber-100 text-amber-700";
        case "REFUNDED":
            return "bg-blue-100 text-blue-700";
        case "FAILED":
            return "bg-red-100 text-red-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

const OrderTable = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<null | string>(null);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState("");
    // new pagination state
    const [page, setPage] = useState(1);
    const [limit] = useState(10); // you can make this selectable
    const [totalPages, setTotalPages] = useState(1);
    const navigate = useNavigate();

    const handlePaymentChange = async (orderId: string, status: string) => {
        try {
            await updatePaymentStatus(orderId, status);
            toast.success("Payment status updated");
            setOrders((prev: any) =>
                prev.map((obj: any) => (obj?._id == orderId ? { ...obj, paymentDetails: { ...obj?.paymentDetails, paymentStatus: status } } : obj))
            );
        } catch (err) {
            toast.error(err as string);
        }
    };

    // fetch orders once
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setIsLoading(true);
                const res = await getOrders({
                    status: activeFilter.toUpperCase(),
                    search: search,
                    page,
                    limit,
                });

                // assuming your API returns { orders, totalPages }
                setOrders(res?.orders || []);
                setTotalPages(Math.ceil(res?.total / limit));
            } catch (err) {
                setError("Failed to load orders");
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, [activeFilter, search, page, limit]);

    const filteredOrders = useMemo(() => {
        if (activeFilter === "All") return orders;
        return orders.filter((o) => o.orderStatus.toLowerCase() === activeFilter.toLowerCase());
    }, [activeFilter, orders]);

    const stats = useMemo(
        () => ({
            ordersCount: orders.length,
            itemsOrdered: orders.reduce((acc, o) => acc + o.items.length, 0),
            returnsCount: orders.reduce((acc, o) => acc + o.returns.length, 0),
            delivered: orders.filter((o) => o.orderStatus === "DELIVERED").length,
        }),
        [orders]
    );

    const filters = ["All", "Placed", "Shipped", "Delivered", "Cancelled"];

    const handleStatusChange = async (orderId: string, status: string) => {
        try {
            await updateOrderStatus(orderId, status);
            toast.success("Order status updated successfully");
        } catch (error) {
            toast.error(error as string);
        }
    };

    return (
        <div className="border rounded-lg bg-white overflow-hidden">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 p-4 border-b bg-gray-50 text-sm">
                <div>
                    <div className="font-semibold">{stats.ordersCount}</div> Orders
                </div>
                <div>
                    <div className="font-semibold">{stats.itemsOrdered}</div> Items Ordered
                </div>
                <div>
                    <div className="font-semibold">{stats.returnsCount}</div> Returns
                </div>
                <div>
                    <div className="font-semibold">{stats.delivered}</div> Orders Delivered
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 p-4 border-b">
                {filters.map((f) => (
                    <Button
                        key={f}
                        variant={f === activeFilter ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                            setActiveFilter(f);
                            setPage(1); // reset page on filter change
                        }}
                    >
                        {f}
                    </Button>
                ))}
            </div>

            {/* Search */}
            <div className="flex items-center justify-between p-4 border-b">
                <div className="relative w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        placeholder="Search by Order ID, Customers"
                        className="pl-9"
                        value={search}
                        onChange={(e: any) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                    />
                </div>
                {/* <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                        Filter
                    </Button>
                    <Button variant="outline" size="sm">
                        Import
                    </Button>
                    <ExcelExport data={orders} fileName="orders" />
                </div> */}
            </div>

            {/* Table */}
            {isLoading ? (
                <TableSkeleton />
            ) : (
                <Table>
                    <TableHeader className="bg-gray-100">
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Payment Method</TableHead>
                            <TableHead>Payment Status</TableHead>
                            <TableHead>Order Status</TableHead>
                            <TableHead>Ordered Date</TableHead>
                            <TableHead>Delivery Method</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {error ? (
                            <TableRow>
                                <TableCell colSpan={11} className="text-center py-8 text-red-500">
                                    {error}
                                </TableCell>
                            </TableRow>
                        ) : filteredOrders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={11} className="text-center py-8">
                                    No orders found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredOrders.map((order, idx) => (
                                <TableRow key={order._id} className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}>
                                    <TableCell className="font-medium text-blue-600 cursor-pointer">{order.orderNumber}</TableCell>
                                    <TableCell>
                                        {moment(order.createdAt).format("DD MMM YYYY")}
                                        <div className="text-xs text-gray-500">{moment(order.createdAt).format("hh:mm A")}</div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="font-semibold">{order.userId.name}</div>
                                        <div className="text-sm text-gray-500">{order.shippingAddress.phone}</div>
                                    </TableCell>
                                    <TableCell>
                                        {order.items.length} item
                                        {order.items.length !== 1 ? "s" : ""}
                                    </TableCell>
                                    <TableCell>
                                        AED {order.totalAmount.toFixed(2)}
                                        {order.discount > 0 && <div className="text-xs text-green-600">Saved AED {order.discount.toFixed(2)}</div>}
                                    </TableCell>
                                    <TableCell>{order.paymentDetails.paymentMethod || "—"}</TableCell>
                                    <TableCell>
                                        <select
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(
                                                order.paymentDetails.paymentStatus
                                            )}`}
                                            value={order.paymentDetails.paymentStatus}
                                            onChange={(e) => handlePaymentChange(order._id, e.target.value)}
                                        >
                                            <option value="COMPLETED">COMPLETED</option>
                                            <option value="PENDING">PENDING</option>
                                            <option value="REFUNDED">REFUNDED</option>
                                            <option value="FAILED">FAILED</option>
                                        </select>
                                    </TableCell>

                                    <TableCell>
                                        <select
                                            onChange={(e) => handleStatusChange(order?._id, e.target.value)}
                                            value={order?.orderStatus}
                                            name=""
                                            id=""
                                        >
                                            <option value="PLACED">PLACED</option>
                                            <option value="DELIVERED">DELIVERED</option>
                                            <option value="SHIPPED">SHIPPED</option>
                                            <option value="CANCELLED">CANCELLED</option>
                                        </select>
                                    </TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.deliveryStatus)}`}>
                                            {new Date(order?.createdAt).toDateString()}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                                            {order.deliveryMethod || "Free Shipping"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedOrderId(order?._id);
                                                    setIsModalOpen(true);
                                                }}
                                                className="p-1 rounded hover:bg-gray-100"
                                                title="View"
                                            >
                                                <Eye className="w-5 h-5 text-gray-600 hover:text-blue-600 cursor-pointer" />
                                            </button>
                                            {/* <button className="p-1 rounded hover:bg-gray-100" title="Delete">
                                            <Trash className="w-5 h-5 text-gray-600 hover:text-red-600 cursor-pointer" />
                                        </button> */}
                                            <button
                                                onClick={() => navigate(`/admin/orders/${order?._id}`)}
                                                className="p-1 rounded hover:bg-gray-100"
                                                title="Delete"
                                            >
                                                <Edit className="text-blue-600 w-5 h-5 text-gray-600 hover:text-red-600 cursor-pointer" />
                                            </button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            )}
            {isModalOpen && <OrderViewModal orderId={selectedOrderId} setIsModalOpen={setIsModalOpen} />}

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 p-4 border-t">
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                    Previous
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Button key={p} variant={page === p ? "default" : "outline"} size="sm" onClick={() => setPage(p)}>
                        {p}
                    </Button>
                ))}
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                    Next
                </Button>
            </div>
        </div>
    );
};

export default OrderTable;
