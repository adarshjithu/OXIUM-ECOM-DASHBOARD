"use client";

import { getOrderById } from "@/api/orderApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import { TableSkeleton } from "../ui/TableSkeleton";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // ✅ Correct import

export const OrderViewModal = ({ orderId, setIsModalOpen }: any) => {
  const [order, setOrder] = useState<any>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!orderId) return;
        setLoading(true);
        const res = await getOrderById(orderId);
        setOrder(res?.order);
        setLoading(false);
      } catch (error: any) {
        setLoading(false);
        toast.error(error?.message || "Failed to load order");
      }
    };
    fetchData();
  }, [orderId]);

  const downloadPDF = () => {
    if (!order) return;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Order Details", 14, 20);

    // Order Info
    doc.setFontSize(12);
    doc.text("Order Information:", 14, 30);
    doc.text(`Order ID: ${order.orderNumber}`, 14, 36);
    doc.text(`Status: ${order.orderStatus}`, 14, 42);
    doc.text(
      `Created: ${moment(order.createdAt).format("DD MMM YYYY, hh:mm A")}`,
      14,
      48
    );
    doc.text(
      `Updated: ${moment(order.updatedAt).format("DD MMM YYYY, hh:mm A")}`,
      14,
      54
    );

    // Customer Info
    doc.text("Customer:", 14, 64);
    doc.text(`Name: ${order.userId?.name}`, 14, 70);
    doc.text(`Email: ${order.userId?.email}`, 14, 76);
    doc.text(`Phone: ${order.shippingAddress?.phone}`, 14, 82);
    doc.text(
      `City: ${order.shippingAddress?.city}, ${order.shippingAddress?.emirate}`,
      14,
      88
    );

    // Payment Info
    doc.text("Payment:", 14, 98);
    doc.text(`Method: ${order.paymentDetails?.paymentMethod}`, 14, 104);
    doc.text(`Status: ${order.paymentDetails?.paymentStatus}`, 14, 110);
    doc.text(`Subtotal: AED ${order.subTotal}`, 14, 116);
    doc.text(`Discount: AED ${order.discount}`, 14, 122);
    doc.text(`Total: AED ${order.totalAmount}`, 14, 128);

    // Items Table
    const itemRows = order.items?.map((item: any) => [
      item.productId?.name,
      item.quantity,
      item.price.toFixed(2),
      item.mrp?.toFixed(2) || "-",
    ]);
    
    autoTable(doc, {
      startY: 140,
      head: [["Product", "Qty", "Price (AED)", "MRP (AED)"]],
      body: itemRows,
    });

    doc.save(`${order.orderNumber}.pdf`);
  };

  if (!order) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <TableSkeleton />
      </div>
    );
  }

  if (loading) return <TableSkeleton />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">Order Details</h2>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => setIsModalOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Basic Info */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">
              Order Information
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Order ID:</span> {order.orderNumber}
              </div>
              <div>
                <span className="font-medium">Status:</span> {order.orderStatus}
              </div>
              <div>
                <span className="font-medium">Created:</span>{" "}
                {moment(order.createdAt).format("DD MMM YYYY, hh:mm A")}
              </div>
              <div>
                <span className="font-medium">Updated:</span>{" "}
                {moment(order.updatedAt).format("DD MMM YYYY, hh:mm A")}
              </div>
            </div>
          </div>

          {/* Customer */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Customer</h3>
            <div className="text-sm space-y-1">
              <div>
                <span className="font-medium">Name:</span> {order.userId?.name}
              </div>
              <div>
                <span className="font-medium">Email:</span> {order.userId?.email}
              </div>
              <div>
                <span className="font-medium">Phone:</span>{" "}
                {order.shippingAddress?.phone}
              </div>
              <div>
                <span className="font-medium">City:</span>{" "}
                {order.shippingAddress?.city}, {order.shippingAddress?.emirate}
              </div>
            </div>
          </div>

          {/* Payment */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Payment</h3>
            <div className="text-sm space-y-1">
              <div>
                <span className="font-medium">Method:</span>{" "}
                {order.paymentDetails?.paymentMethod}
              </div>
              <div>
                <span className="font-medium">Status:</span>{" "}
                {order.paymentDetails?.paymentStatus}
              </div>
              <div>
                <span className="font-medium">Subtotal:</span> AED {order.subTotal}
              </div>
              <div>
                <span className="font-medium">Discount:</span> AED {order.discount}
              </div>
              <div>
                <span className="font-medium">Total:</span> AED {order.totalAmount}
              </div>
            </div>
          </div>

          {/* Items */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Items</h3>
            <div className="divide-y border rounded-md">
              {order.items?.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-3 hover:bg-gray-50"
                >
                  <img
                    src={item.productId?.thumbnail}
                    alt={item.productId?.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.productId?.name}</p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity} | AED {item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between px-6 py-4 border-t">
          <button
            onClick={() => setIsModalOpen(false)}
            className="px-4 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Close
          </button>
          <button
            onClick={downloadPDF}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};
