import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tabs } from "@radix-ui/react-tabs";
import { useState } from "react";

export default function AddProduct() {
  const [activeTab, setActiveTab] = useState("General Details");
  const options = [
    { value: "General Details", label: "General Details" },
    { value: "Attributes", label: "Attributes" },
  ];
  return (
    <div className="w-full">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/products">Customers</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="capitalize text-[#845C04] bg-[#FFF9E7] p-2 rounded-sm">
              Add Product
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex justify-between ">
        <Tabs
          defaultValue="summary"
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full mt-4"
        >
          <div className="relative">
            <div className="overflow-x-auto pb-2 -mb-2">
              <TabsList className="h-auto flex-wrap sm:flex-nowrap ">
                {options.map((status) => (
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
        <div className="flex gap-2">
          <Button variant="outline">Cancel</Button>
          <Button
            variant="outline"
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
          >
            Save
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-y-6 gap-x-4">
        <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl p-4">
          <h2 className="text-base font-semibold mb-6">Upload Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4"></div>
        </div>{" "}
        <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
          {" "}
          <h2 className="text-base font-semibold mb-6">Product Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-y-6 gap-x-4">
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Product Name</p>
              <Input placeholder="Enter product name" />
              <p className="text-[#71717A] text-xs">
                Do not exceed 20 characters when entering the product name{" "}
              </p>
            </div>
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Product Description</p>
              <Textarea placeholder="Enter Description" />
              <p className="text-[#71717A] text-xs">
                Ensure product description does not exceed 100 characters
              </p>
            </div>{" "}
          </div>
        </div>{" "}
        <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
          {" "}
          <h2 className="text-base font-semibold mb-6">Brand & Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Brand</p>
              <Select>
                <SelectTrigger id="discountType">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent></SelectContent>
              </Select>
            </div>
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Category</p>
              <Select>
                <SelectTrigger id="discountType">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent></SelectContent>
              </Select>
            </div>{" "}
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Sub Category</p>
              <Select>
                <SelectTrigger id="discountType">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent></SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
          {" "}
          <h2 className="text-base font-semibold mb-6">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Actual Price</p>
              <Input placeholder="Enter" />
            </div>
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Ofter Price</p>
              <Input placeholder="Enter" />
            </div>{" "}
            <div>
              <p className="text-[#09090B] mb-1 text-sm">Tax (%)</p>
              <Select>
                <SelectTrigger id="discountType">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent></SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl p-4">
          <h2 className="text-base font-semibold mb-6">Others</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
            <div className="flex items-center gap-1">
              <Checkbox id="deal-of-day" />
              <label
                htmlFor="deal-of-day"
                className="text-[#09090B] text-sm cursor-pointer"
              >
                Deal of the day
              </label>
            </div>

            <div className="flex items-center gap-1">
              <Checkbox id="prepaid" />
              <label
                htmlFor="prepaid"
                className="text-[#09090B] text-sm cursor-pointer"
              >
                Prepaid
              </label>
            </div>

            <div className="flex items-center gap-1">
              <Checkbox id="cash-on-delivery" />
              <label
                htmlFor="cash-on-delivery"
                className="text-[#09090B] text-sm cursor-pointer"
              >
                Cash on Delivery
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
