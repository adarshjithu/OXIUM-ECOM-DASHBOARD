import CustomerCard from "@/components/customer/customerCard";
import OrderTable from "@/components/customer/orderTable";
import TransactionTable from "@/components/customer/TransactionTable";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCustomerService } from "@/store/useCustomers";
import { useState } from "react";
import { useParams } from "react-router";
export default function customerView() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("summary");
  const { useCustomerById } = useCustomerService();
  const { data, isLoading } = useCustomerById(id);
  const customer = data?.data;
  const statusOptions = [
    { value: "summary", label: "Summary" },
    { value: "orders", label: "Orders" },
    { value: "transactions", label: "Transactions" },
  ];
  return (
    <div className="w-full">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/customers">Customers</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>Customer details</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="capitalize text-[#845C04] bg-[#FFF9E7] p-2 rounded-sm">
              {activeTab}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Tabs
        defaultValue="summary"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full mt-4"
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

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between py-4 pt-9">
        <div className="flex flex-col gap-4 md:flex-row md:h-8 md:items-center md:space-x-9 text-sm">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              Total Orders
            </span>
            <span className="text-sm text-[#09090B]">0</span>
          </div>

          <Separator orientation="vertical" className="hidden md:block" />

          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              Total Purchases
            </span>
            <span className="text-sm text-[#09090B]">No data</span>
          </div>
        </div>
      </div>
      {activeTab === "summary" && (
        <CustomerCard customer={customer} isLoading={isLoading} />
      )}
      {activeTab === "orders" && <OrderTable />}
      {activeTab === "transactions" && <TransactionTable />}
    </div>
  );
}
