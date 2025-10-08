import React from "react";
import * as XLSX from "xlsx";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

interface ExcelExportProps {
  data: any[];
  fileName?: string;
}

const ExcelExport: React.FC<ExcelExportProps> = ({ data, fileName = "orders" }) => {
  const exportToExcel = () => {
    if (!data || data.length === 0) {
      toast.error("No data to export");
      return;
    }

    const formatted: any[] = [];

    data.forEach((order) => {
      if (order.items && order.items.length > 0) {
        order.items.forEach((item: any) => {
          formatted.push({
            OrderID: order.orderNumber,
            OrderStatus: order.orderStatus,
            CreatedAt: new Date(order.createdAt).toLocaleString(),
            UpdatedAt: new Date(order.updatedAt).toLocaleString(),
            Discount: order.discount,
            SubTotal: order.subTotal,
            ShippingFee: order.shippingFee,
            TotalAmount: order.totalAmount,
            PaymentMethod: order.paymentDetails?.paymentMethod || "N/A",
            PaymentStatus: order.paymentDetails?.paymentStatus || "N/A",
            CustomerName: order.userId?.name || "N/A",
            CustomerEmail: order.userId?.email || "N/A",
            ShippingName: order.shippingAddress?.name || "N/A",
            Phone: order.shippingAddress?.phone || "N/A",
            Emirate: order.shippingAddress?.emirate || "N/A",
            City: order.shippingAddress?.city || "N/A",
            Area: order.shippingAddress?.area || "N/A",
            Street: order.shippingAddress?.street || "N/A",
            Building: order.shippingAddress?.building || "N/A",
            Apartment: order.shippingAddress?.apartment || "N/A",
            Landmark: order.shippingAddress?.landmark || "N/A",
            ItemProductID: item.productId?._id || "N/A",
            ItemVariantID: item.variantId || "N/A",
            ItemQuantity: item.quantity,
            ItemPrice: item.price,
            ItemMRP: item.mrp,
          });
        });
      } else {
        formatted.push({
          OrderID: order.orderNumber,
          OrderStatus: order.orderStatus,
          CreatedAt: new Date(order.createdAt).toLocaleString(),
          UpdatedAt: new Date(order.updatedAt).toLocaleString(),
          Discount: order.discount,
          SubTotal: order.subTotal,
          ShippingFee: order.shippingFee,
          TotalAmount: order.totalAmount,
          PaymentMethod: order.paymentDetails?.paymentMethod || "N/A",
          PaymentStatus: order.paymentDetails?.paymentStatus || "N/A",
          CustomerName: order.userId?.name || "N/A",
          CustomerEmail: order.userId?.email || "N/A",
          ShippingName: order.shippingAddress?.name || "N/A",
          Phone: order.shippingAddress?.phone || "N/A",
          Emirate: order.shippingAddress?.emirate || "N/A",
          City: order.shippingAddress?.city || "N/A",
          Area: order.shippingAddress?.area || "N/A",
          Street: order.shippingAddress?.street || "N/A",
          Building: order.shippingAddress?.building || "N/A",
          Apartment: order.shippingAddress?.apartment || "N/A",
          Landmark: order.shippingAddress?.landmark || "N/A",
          ItemProductID: "",
          ItemVariantID: "",
          ItemQuantity: "",
          ItemPrice: "",
          ItemMRP: "",
        });
      }
    });

    // Excel
    const worksheet = XLSX.utils.json_to_sheet(formatted);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");
    XLSX.writeFile(workbook, `${fileName}_${Date.now()}.xlsx`);
  };

  const exportToCSV = () => {
    if (!data || data.length === 0) {
      toast.error("No data to export");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(
      data.flatMap((order) =>
        order.items.length > 0
          ? order.items.map((item: any) => ({
              OrderID: order.orderNumber,
              OrderStatus: order.orderStatus,
              CreatedAt: new Date(order.createdAt).toLocaleString(),
              UpdatedAt: new Date(order.updatedAt).toLocaleString(),
              Discount: order.discount,
              SubTotal: order.subTotal,
              ShippingFee: order.shippingFee,
              TotalAmount: order.totalAmount,
              PaymentMethod: order.paymentDetails?.paymentMethod || "N/A",
              PaymentStatus: order.paymentDetails?.paymentStatus || "N/A",
              CustomerName: order.userId?.name || "N/A",
              CustomerEmail: order.userId?.email || "N/A",
              ShippingName: order.shippingAddress?.name || "N/A",
              Phone: order.shippingAddress?.phone || "N/A",
              Emirate: order.shippingAddress?.emirate || "N/A",
              City: order.shippingAddress?.city || "N/A",
              Area: order.shippingAddress?.area || "N/A",
              Street: order.shippingAddress?.street || "N/A",
              Building: order.shippingAddress?.building || "N/A",
              Apartment: order.shippingAddress?.apartment || "N/A",
              Landmark: order.shippingAddress?.landmark || "N/A",
              ItemProductID: item.productId?._id || "N/A",
              ItemVariantID: item.variantId || "N/A",
              ItemQuantity: item.quantity,
              ItemPrice: item.price,
              ItemMRP: item.mrp,
            }))
          : [
              {
                OrderID: order.orderNumber,
                OrderStatus: order.orderStatus,
                CreatedAt: new Date(order.createdAt).toLocaleString(),
                UpdatedAt: new Date(order.updatedAt).toLocaleString(),
                Discount: order.discount,
                SubTotal: order.subTotal,
                ShippingFee: order.shippingFee,
                TotalAmount: order.totalAmount,
                PaymentMethod: order.paymentDetails?.paymentMethod || "N/A",
                PaymentStatus: order.paymentDetails?.paymentStatus || "N/A",
                CustomerName: order.userId?.name || "N/A",
                CustomerEmail: order.userId?.email || "N/A",
                ShippingName: order.shippingAddress?.name || "N/A",
                Phone: order.shippingAddress?.phone || "N/A",
                Emirate: order.shippingAddress?.emirate || "N/A",
                City: order.shippingAddress?.city || "N/A",
                Area: order.shippingAddress?.area || "N/A",
                Street: order.shippingAddress?.street || "N/A",
                Building: order.shippingAddress?.building || "N/A",
                Apartment: order.shippingAddress?.apartment || "N/A",
                Landmark: order.shippingAddress?.landmark || "N/A",
                ItemProductID: "",
                ItemVariantID: "",
                ItemQuantity: "",
                ItemPrice: "",
                ItemMRP: "",
              },
            ]
      )
    );

    const csvOutput = XLSX.utils.sheet_to_csv(worksheet);

    const blob = new Blob([csvOutput], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${fileName}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={exportToExcel}>
        Export Excel
      </Button>
      <Button variant="outline" size="sm" onClick={exportToCSV}>
        Export CSV
      </Button>
    </div>
  );
};

export default ExcelExport;
