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
import { useDiscount } from "@/store/useDiscount";
import { ArrowUpFromLine, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Discount() {
  const { getDiscounts } = useDiscount();
  const navigate = useNavigate();
  const { data, isLoading, isError } = getDiscounts();
  const discounts = data?.data || [];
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
    if (selectedCount === discounts.length) {
      setSelectedRows({});
    } else {
      const newSelected: Record<string, boolean> = {};
      discounts.forEach((discount) => {
        newSelected[discount.id] = true;
      });
      setSelectedRows(newSelected);
    }
  };
  const [activeTab, setActiveTab] = useState("all");

  const statusOptions = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "scheduled", label: "Scheduled" },
    { value: "expired", label: "Expired" },
  ];
  return (
    <div className="w-full">
      <div className="flex items-start justify-between py-4 pt-7">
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
        <div className="flex gap-2">
          <Button variant="outline">
            Export <ArrowUpFromLine className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
            onClick={() => navigate("/create-discount")}
          >
            Add Discount
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10 border-r text-center">
                <Checkbox
                  checked={
                    selectedCount === discounts.length && discounts.length > 0
                  }
                  onCheckedChange={toggleAll}
                  disabled={discounts.length === 0}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead className="border-r">Title</TableHead>
              <TableHead className="border-r">Status</TableHead>
              <TableHead className="border-r">Method</TableHead>
              <TableHead className="border-r">Type</TableHead>
              <TableHead>Used</TableHead>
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
                  Failed to load discounts.
                </TableCell>
              </TableRow>
            ) : discounts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  No results.
                </TableCell>
              </TableRow>
            ) : (
              discounts.map((discount) => (
                <TableRow key={discount.id}>
                  <TableCell className="py-2  border-r text-center">
                    <Checkbox
                      checked={!!selectedRows[discount.id]}
                      onCheckedChange={() => toggleRow(discount.id)}
                      aria-label={`Select discount ${discount.id}`}
                    />
                  </TableCell>
                  <TableCell className="border-r">
                    <div className="flex flex-col">
                      <span className="font-medium">{discount.offer}</span>
                      <span className="text-xs text-gray-600">
                        {discount.description}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="border-r">{discount.status}</TableCell>
                  <TableCell className="border-r">{discount.method}</TableCell>
                  <TableCell className="border-r">
                    <div className="flex flex-col">
                      <span className="font-medium">{discount.type}</span>
                      <span className="text-xs text-gray-600">
                        {discount.typeDes}
                      </span>
                    </div>
                  </TableCell>{" "}
                  <TableCell>{discount.used}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {selectedCount} of {totalCount}{" "}
          {totalCount === 1 ? "discount" : "discounts"} selected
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
