import React, { useState, useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MoreVertical, Search } from "lucide-react";
import moment from "moment";
import { useOrderService } from "../store/useOrders";

const dummyOrders = [
    {
        _id: "651f1a5b8d456f001f3d8a1a",
        userId: "651f1a5b8d456f001f3d8a11",
        orderNumber: "ORD-1698765432101-000001",
        items: [
            { productId: "651f1a5b8d456f001f3d8a21", variantId: "651f1a5b8d456f001f3d8a22", quantity: 2, price: 499, mrp: 599 },
            { productId: "651f1a5b8d456f001f3d8a23", variantId: "651f1a5b8d456f001f3d8a24", quantity: 1, price: 1299, mrp: 1499 },
        ],
        shippingAddress: { name: "John Doe", phone: 9712345678 },
        paymentDetails: { paymentMethod: "ONLINE", paymentStatus: "COMPLETED", amount: 2197 },
        orderStatus: "DELIVERED",
        totalAmount: 2197,
        discount: 100,
        createdAt: new Date("2023-10-30T10:00:00Z"),
        updatedAt: new Date("2023-11-02T14:30:00Z"),
        returns: [],
        deliveryStatus: "DELIVERED",
        deliveryMethod: "Free Shipping",
    },
    {
        _id: "651f1a5b8d456f001f3d8a1b",
        userId: "651f1a5b8d456f001f3d8a12",
        orderNumber: "ORD-1698765432102-000002",
        items: [{ productId: "651f1a5b8d456f001f3d8a25", variantId: "651f1a5b8d456f001f3d8a26", quantity: 3, price: 299, mrp: 399 }],
        shippingAddress: { name: "Jane Smith", phone: 9712345679 },
        paymentDetails: { paymentMethod: "COD", paymentStatus: "PENDING", amount: 907 },
        orderStatus: "PLACED",
        totalAmount: 907,
        discount: 0,
        createdAt: new Date("2023-10-31T11:30:00Z"),
        updatedAt: new Date("2023-10-31T11:30:00Z"),
        returns: [],
        deliveryStatus: "PLACED",
        deliveryMethod: "Free Shipping",
    },
];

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

const OrderTable = ({ orders = dummyOrders, isLoading = false, error = null }) => {
    const [activeFilter, setActiveFilter] = useState("All");
    const { useGetOrders } = useOrderService();
    const { data } = useGetOrders();

    // Filtered data
    const filteredOrders = useMemo(() => {
        if (activeFilter === "All") return orders;
        return orders.filter((o) => o.orderStatus.toLowerCase() === activeFilter.toLowerCase());
    }, [activeFilter, orders]);

    const stats = useMemo(() => ({
        ordersCount: orders.length,
        itemsOrdered: orders.reduce((acc, o) => acc + o.items.length, 0),
        returnsCount: orders.reduce((acc, o) => acc + o.returns.length, 0),
        delivered: orders.filter((o) => o.orderStatus === "DELIVERED").length,
    }), [orders]);

    const filters = ["All", "Placed", "Shipped", "Delivered", "Cancelled"];

    return (
        <div className="border rounded-lg bg-white overflow-hidden">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 p-4 border-b bg-gray-50 text-sm">
                <div><div className="font-semibold">{stats.ordersCount}</div> Orders</div>
                <div><div className="font-semibold">{stats.itemsOrdered}</div> Items Ordered</div>
                <div><div className="font-semibold">{stats.returnsCount}</div> Returns</div>
                <div><div className="font-semibold">{stats.delivered}</div> Orders Delivered</div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 p-4 border-b">
                {filters.map((f) => (
                    <Button key={f} variant={f === activeFilter ? "default" : "outline"} size="sm" onClick={() => setActiveFilter(f)}>
                        {f}
                    </Button>
                ))}
            </div>

            {/* Search */}
            <div className="flex items-center justify-between p-4 border-b">
                <div className="relative w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input placeholder="Search by Order ID, Customers" className="pl-9" />
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">Filter</Button>
                    <Button variant="outline" size="sm">Import</Button>
                    <Button variant="outline" size="sm">Export</Button>
                </div>
            </div>

            {/* Table */}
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
                        <TableHead>Delivery Status</TableHead>
                        <TableHead>Delivery Method</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        <TableRow><TableCell colSpan={11} className="text-center py-8">Loading orders...</TableCell></TableRow>
                    ) : error ? (
                        <TableRow><TableCell colSpan={11} className="text-center py-8 text-red-500">Failed to load data</TableCell></TableRow>
                    ) : filteredOrders.length === 0 ? (
                        <TableRow><TableCell colSpan={11} className="text-center py-8">No orders found.</TableCell></TableRow>
                    ) : (
                        filteredOrders.map((order, idx) => (
                            <TableRow key={order._id} className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}>
                                <TableCell className="font-medium text-blue-600 cursor-pointer">{order.orderNumber}</TableCell>
                                <TableCell>
                                    {moment(order.createdAt).format("DD MMM YYYY")}
                                    <div className="text-xs text-gray-500">{moment(order.createdAt).format("hh:mm A")}</div>
                                </TableCell>
                                <TableCell>
                                    <div className="font-semibold">{order.shippingAddress.name}</div>
                                    <div className="text-sm text-gray-500">{order.shippingAddress.phone}</div>
                                </TableCell>
                                <TableCell>{order.items.length} item{order.items.length !== 1 ? "s" : ""}</TableCell>
                                <TableCell>
                                    AED {order.totalAmount.toFixed(2)}
                                    {order.discount > 0 && <div className="text-xs text-green-600">Saved AED {order.discount.toFixed(2)}</div>}
                                </TableCell>
                                <TableCell>{order.paymentDetails.paymentMethod || "—"}</TableCell>
                                <TableCell>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(order.paymentDetails.paymentStatus)}`}>
                                        {order.paymentDetails.paymentStatus}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.orderStatus)}`}>
                                        {order.orderStatus}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.deliveryStatus)}`}>
                                        {order.deliveryStatus}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">{order.deliveryMethod || "Free Shipping"}</span>
                                </TableCell>
                                <TableCell className="text-right">
                                    <MoreVertical className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 p-4 border-t">
                <Button variant="outline" size="sm">Previous</Button>
                {[1, 2, 3].map((page) => (
                    <Button key={page} variant={page === 2 ? "default" : "outline"} size="sm">{page}</Button>
                ))}
                <Button variant="outline" size="sm">Next</Button>
            </div>
        </div>
    );
};

export default OrderTable;
