import { Button } from "@/components/ui/button";
import moment from "moment";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProductService } from "@/store/useProduct";

import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Settings2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Products() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const { useGetProducts, usePatchDeal, usePatchFeature } = useProductService();
  const { data, isLoading, isError } = useGetProducts({
    page,
    limit,
  });
  const { mutate: patchDeal } = usePatchDeal();
  const { mutate: patchFeature } = usePatchFeature();
  const products = data?.data?.products || [];
  const totalPages = data?.totalPages || 1;
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  const statusOptions = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "draft", label: "Draft" },
    { value: "archived", label: "Archived" },
  ];
  return (
    <div className="w-full">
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
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between py-4 pt-9">
        <div className="flex flex-col gap-4 md:flex-row md:h-8 md:items-center md:space-x-9 text-sm">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              Products by sell-through rate
            </span>
            <span className="text-sm text-[#09090B]">0</span>
          </div>

          <Separator orientation="vertical" className="hidden md:block" />

          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              Products by days of inventory remaining
            </span>
            <span className="text-sm text-[#09090B]">No</span>
          </div>

          <Separator orientation="vertical" className="hidden md:block" />

          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              ABC product analysis
            </span>
            <span className="text-sm text-[#09090B]">AED 39,4M C-grade</span>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-start justify-end py-4 pt-7">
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
            onClick={() => {
              navigate("/products/add");
            }}
          >
            Add Products
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="border-r">Product</TableHead>
              <TableHead className="border-r">Stock</TableHead>
              <TableHead className="border-r">Price</TableHead>
              <TableHead className="border-r">Created Date</TableHead>
              <TableHead className="border-r">Category</TableHead>
              <TableHead className="border-r">Deal of the day</TableHead>
              <TableHead className="border-r">Featured</TableHead>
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
                  Failed to load products.
                </TableCell>
              </TableRow>
            ) : products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  No results.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product: any) => (
                <TableRow key={product?._id}>
                  <TableCell className="border-r">
                    <div className="flex items-center">
                      <img
                        src={product?.thumbnail}
                        alt={product?.name}
                        className="mr-3 h-10 w-10 object-contain border rounded-md border-gray-200  "
                      />
                      {product?.name}
                    </div>
                  </TableCell>
                  <TableCell className="border-r">
                    <div className="grid grid-cols-3 ">
                      <div className="w-full flex flex-col ">
                        <span className="text-gray-500">On hand</span>
                        <span>{product?.stock?.onHand}</span>
                      </div>
                      <div className="w-full flex flex-col ">
                        <span className="text-gray-500">Min</span>
                        <span>{product?.stock?.min}</span>
                      </div>
                      <div className="w-full flex flex-col ">
                        <span className="text-gray-500">Max</span>
                        <span>{product?.stock?.max}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="border-r">
                    <div className="grid grid-cols-2 ">
                      <div className="flex flex-col">
                        <span className="text-gray-500">Actual</span>
                        <span>{product?.minPrice}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-gray-500">Offer</span>
                        <span>{product?.maxPrice}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="border-r">
                    {moment(product?.createdAt).format("YYYY-MM-DD")}
                  </TableCell>
                  <TableCell className="border-r">
                    {product?.category?.name}
                  </TableCell>
                  <TableCell className="border-r">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isDealOfTheDay"
                        checked={product.isDealOfTheDay}
                        onChange={() =>
                          patchDeal({
                            data: {
                              productIds: [product._id],
                              isDealOfTheDay: !product.isDealOfTheDay,
                            },
                          })
                        }
                        className="sr-only peer"
                      />
                      <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                      <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                    </label>
                  </TableCell>
                  <TableCell>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isFeatured"
                        checked={product.isFeatured}
                        onChange={() =>
                          patchFeature({
                            data: {
                              productIds: [product._id],
                              isFeatured: !product.isFeatured,
                            },
                          })
                        }
                        className="sr-only peer"
                      />
                      <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                      <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                    </label>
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
