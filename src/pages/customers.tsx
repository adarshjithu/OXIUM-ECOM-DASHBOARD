import DeleteReasonModal from "@/components/DeleteReasonModal";
import ActionMenu from "@/components/ui/ActionMenu";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCustomerService } from "@/store/useCustomers";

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
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [sortOrder, setSortOrder] = useState("asc");
  const { useGetCustomers } = useCustomerService();
  const { data, isLoading, isError, refetch } = useGetCustomers({
    page,
    limit,
    sortOrder,
  });
  const navigate = useNavigate();
  const customers = data?.data || [];
  const totalCount = data?.total || 0;
  const totalPages = data?.totalPages || 1;
  return (
    <div className="w-full">
      <div className="flex items-start justify-between py-4 ">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-[#4E575C]">
            Total Customers
          </span>
          <span className="text-sm  text-[#09090B]">{totalCount}</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Filter <Settings2 className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          >
            Sort <ArrowDownWideNarrow className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
            onClick={() => refetch()}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="border-r"> Name</TableHead>
              <TableHead className="border-r">Email</TableHead>
              <TableHead className="border-r">Phone</TableHead>
              <TableHead className="border-r">Image</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-red-500">
                  Failed to load data
                </TableCell>
              </TableRow>
            ) : customers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  No results.
                </TableCell>
              </TableRow>
            ) : (
              customers.map((i: any) => (
                <TableRow key={i?._id}>
                  <TableCell className="border-r">
                    <span
                      className="text-[#0D2C8D] cursor-pointer"
                      onClick={() => navigate(`/customer/${i._id}`)}
                    >
                      {i.name}
                    </span>
                  </TableCell>
                  <TableCell className="border-r">
                    {i.email ? i.email : "-"}
                  </TableCell>
                  <TableCell className="border-r">
                    {i.phone ? i.phone?.code + " " + i.phone?.number : "-"}
                  </TableCell>
                  <TableCell className="border-r">
                    {i.profilePic ? (
                      <img
                        src={i.profilePic}
                        alt={i.name}
                        style={{ width: 40, height: 40, objectFit: "cover" }}
                      />
                    ) : (
                      "-"
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            <ChevronLeft />
          </Button>
          <span className="text-xs px-2">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
