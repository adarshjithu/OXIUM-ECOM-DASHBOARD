import { getOrderById } from "@/api/orderApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useParams } from "react-router";
import { TableSkeleton } from "@/components/ui/TableSkeleton";

function OrderDetailsPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!orderId) return;
        setLoading(true);
        const res = await getOrderById(orderId);
        setOrder(res?.order);
        setLoading(false);
      } catch (error) {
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

    doc.text("Customer:", 14, 64);
    doc.text(`Name: ${order.userId?.name}`, 14, 70);
    doc.text(`Email: ${order.userId?.email}`, 14, 76);
    doc.text(`Phone: ${order.shippingAddress?.phone}`, 14, 82);
    doc.text(
      `City: ${order.shippingAddress?.city}, ${order.shippingAddress?.emirate}`,
      14,
      88
    );

    doc.text("Payment:", 14, 98);
    doc.text(`Method: ${order.paymentDetails?.paymentMethod}`, 14, 104);
    doc.text(`Status: ${order.paymentDetails?.paymentStatus}`, 14, 110);
    doc.text(`Subtotal: AED ${order.subTotal}`, 14, 116);
    doc.text(`Discount: AED ${order.discount}`, 14, 122);
    doc.text(`Total: AED ${order.totalAmount}`, 14, 128);

    const itemRows = order.items?.map((item) => [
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

    doc.save(`${order?.orderNumber}.pdf`);
  };

  if (!order || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <TableSkeleton />
      </div>
    );
  }

  return (
    <div className="">
      <div className="">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-4 border-b bg-white rounded-t-lg shadow">
          <h2 className="text-2xl font-semibold tracking-tight">
            Order #{order.orderNumber}
          </h2>
          <button
            onClick={downloadPDF}
            className="px-4 py-2 text-sm bg-[#0D2C8D] 0 text-white rounded hover:bg-blue-700"
          >
            Download PDF
          </button>
        </div>

        {/* Main content grid */}
        <div className="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white">
          {/* Order Info */}
          <section className="bg-gray-100 p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Order Information</h3>
            <div className="bg-white p-6 rounded">
              <div className="space-y-2 text-sm text-gray-700">
                <div><span className="font-medium">ID:</span> {order.orderNumber}</div>
                <div><span className="font-medium">Status:</span> {order.orderStatus}</div>
                <div><span className="font-medium">Created:</span> {moment(order.createdAt).format("DD MMM YYYY, hh:mm A")}</div>
                <div><span className="font-medium">Updated:</span> {moment(order.updatedAt).format("DD MMM YYYY, hh:mm A")}</div>
              </div>
            </div>
          </section>

          {/* Customer */}
          <section className="bg-gray-100 p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Customer</h3>
            <div className="bg-white p-6 rounded">
              <div className="space-y-2 text-sm text-gray-700">
                <div><span className="font-medium">Name:</span> {order.userId?.name}</div>
                <div><span className="font-medium">Email:</span> {order.userId?.email}</div>
                <div><span className="font-medium">Phone:</span> {order.shippingAddress?.phone}</div>
                <div><span className="font-medium">City:</span> {order.shippingAddress?.city}, {order.shippingAddress?.emirate}</div>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="bg-gray-100 p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Payment</h3>
            <div className="bg-white p-6 rounded">
              <div className="space-y-2 text-sm text-gray-700">
                <div><span className="font-medium">Method:</span> {order.paymentDetails?.paymentMethod}</div>
                <div><span className="font-medium">Status:</span> {order.paymentDetails?.paymentStatus}</div>
                <div><span className="font-medium">Subtotal:</span> AED {order.subTotal}</div>
                <div><span className="font-medium">Discount:</span> AED {order.discount}</div>
                <div><span className="font-medium">Total:</span> AED {order.totalAmount}</div>
              </div>
            </div>
          </section>

          {/* Items */}
          <section className="bg-gray-100 p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Items</h3>
            <div className="bg-white p-6 rounded divide-y border rounded">
              {order.items?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 py-4"
                >
                  <img
                    src={item.productId?.thumbnail}
                    alt={item.productId?.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-base">{item.productId?.name}</div>
                    <div className="text-sm text-gray-600">
                      Qty: {item.quantity} | AED {item.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsPage;
