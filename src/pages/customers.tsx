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
import { useCustomers } from "@/store/useCustomers";

import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Settings2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Customers() {
  const { getCustomers } = useCustomers();
  const navigate = useNavigate();
  const { data, isLoading, isError } = getCustomers();
  const customers = data?.data || [];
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
    if (selectedCount === customers.length) {
      setSelectedRows({});
    } else {
      const newSelected: Record<string, boolean> = {};
      customers.forEach((customer) => {
        newSelected[customer.id] = true;
      });
      setSelectedRows(newSelected);
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-start justify-between py-4 ">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-[#4E575C]">
            Total Customers
          </span>
          <span className="text-sm  text-[#09090B]">24</span>{" "}
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Filter <Settings2 className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline">
            Sort <ArrowDownWideNarrow className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
          >
            <RefreshCw className="h-4 w-4" />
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
                    selectedCount === customers.length && customers.length > 0
                  }
                  onCheckedChange={toggleAll}
                  disabled={customers.length === 0}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead className="border-r">Customer Name</TableHead>
              <TableHead className="border-r">Email</TableHead>
              <TableHead className="border-r">Address</TableHead>
              <TableHead className="border-r">Orders</TableHead>
              <TableHead className="border-r">Amount Spent</TableHead>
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
                  Failed to load customers.
                </TableCell>
              </TableRow>
            ) : customers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  No results.
                </TableCell>
              </TableRow>
            ) : (
              customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="py-2  border-r text-center">
                    <Checkbox
                      checked={!!selectedRows[customer.id]}
                      onCheckedChange={() => toggleRow(customer.id)}
                      aria-label={`Select customer ${customer.id}`}
                    />
                  </TableCell>
                  <TableCell className="border-r">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[#0D2C8D] cursor-pointer "
                        onClick={() => navigate(`/customer/${customer.id}`)}
                      >
                        {customer.name}
                      </span>
                      <div className="h-4 w-px bg-gray-300 mx-1"></div>
                      <span>{customer.phone}</span>
                    </div>
                  </TableCell>

                  <TableCell className="border-r">{customer.email}</TableCell>
                  <TableCell className="border-r">{customer.address}</TableCell>
                  <TableCell className="border-r">{customer.orders}</TableCell>
                  <TableCell>${customer.amountSpent}</TableCell>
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
