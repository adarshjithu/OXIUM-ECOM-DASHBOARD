import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Info } from "lucide-react";

export default function CreateDiscount() {
  return (
    <div className="w-full">
      {/* Breadcrumb and Actions */}
      <div className="flex justify-between items-center mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/discount" className="capitalize">
                Discount
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="capitalize text-[#845C04] bg-[#FFF9E7] px-3 py-1 rounded-sm">
                Create discount
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="rounded-md px-5 py-2 border-[#EBEBEB]"
          >
            Cancel
          </Button>
          <Button className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white rounded-md px-5 py-2 hover:bg-[#0f2c7d]">
            Save
          </Button>
        </div>
      </div>

      {/* Basic Details */}
      <section className="bg-[#F5F5F5] rounded-md p-6 mb-6">
        <h2 className="font-medium text-base mb-4">Basic details</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <Label htmlFor="discountName" className="font-normal text-sm mb-1">
              Discount Name
            </Label>
            <Input id="discountName" placeholder="Enter" />
          </div>
          <div>
            <Label htmlFor="discountCode" className="font-normal text-sm mb-1">
              Discount Code
            </Label>
            <Input id="discountCode" placeholder="Enter" />
          </div>
          <div>
            <Label htmlFor="discountType" className="font-normal text-sm mb-1">
              Discount Type
            </Label>
            <Select>
              <SelectTrigger id="discountType">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Percentage</SelectItem>
                <SelectItem value="amount">Amount</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="discountValue" className="font-normal text-sm mb-1">
              Discount Value
            </Label>
            <Input id="discountValue" placeholder="Enter" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="appliesTo" className="font-normal text-sm mb-1">
              Applies To
            </Label>
            <Select>
              <SelectTrigger id="appliesTo">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Products</SelectItem>
                <SelectItem value="category">Category</SelectItem>
                <SelectItem value="product">Product</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="startDateTime" className="font-normal text-sm mb-1">
              Start Date &amp; Time
            </Label>
            <Input id="startDateTime" placeholder="Enter" />
          </div>
          <div>
            <Label htmlFor="endDateTime" className="font-normal text-sm mb-1">
              End Date &amp; Time
            </Label>
            <Input id="endDateTime" placeholder="Enter" />
          </div>
        </div>
      </section>

      {/* Advanced Settings */}
      <section className="bg-[#F5F5F5] rounded-md p-6">
        <h2 className="font-medium text-base mb-4">Advanced settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <Label htmlFor="minOrderValue" className="font-normal text-sm mb-1">Minimum Order Value</Label>
            <Input id="minOrderValue" placeholder="Enter" />
          </div>
          <div>
            <Label htmlFor="maxDiscountCap" className="font-normal text-sm mb-1">Maximum Discount Cap</Label>
            <Input id="maxDiscountCap" placeholder="Enter" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <Label htmlFor="customerEligibility" className="font-normal text-sm mb-1">Customer Eligibility</Label>
              <Info size={16} className="text-gray-400" />
            </div>
            <Select>
              <SelectTrigger id="customerEligibility">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Customers</SelectItem>
                <SelectItem value="new">New Customers</SelectItem>
                <SelectItem value="existing">Existing Customers</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="usageLimit" className="font-normal text-sm mb-1">Usage Limit</Label>
            <Input id="usageLimit" placeholder="Enter" />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex items-center gap-2">
            <Switch id="stackable" />
            <Label htmlFor="stackable" className="font-normal text-sm mb-1">Stackable with Other Discounts</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="active" defaultChecked />
            <Label htmlFor="active" className="font-normal text-sm mb-1">Active/Inactive</Label>
          </div>
        </div>
      </section>
    </div>
  );
}