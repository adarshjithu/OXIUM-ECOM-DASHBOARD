import AddCategory from "@/components/AddCategory";
import DeleteReasonModal from "@/components/DeleteReasonModal";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCategoriesService } from "@/store/useCategories";
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Settings2,
  Trash2,
} from "lucide-react";
import { useState } from "react";

export default function Categories() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [editCategoryId, setEditCategoryId] = useState<string | null>(null);
  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const {
    useGetCategories,
    useDeleteCategory,
    usePatchCategory,
    useGetCategoryById,
  } = useCategoriesService();
  const { mutate: patchCategory } = usePatchCategory();
  const { data, isLoading, isError } = useGetCategories({
    page,
    limit,
  });
  const { data: editCategoryData, isLoading: isEditLoading } =
    useGetCategoryById(editCategoryId || "");
  const { mutate: deleteCategory } = useDeleteCategory();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const categories = data?.data || [];
  const pagination = data?.pagination || {};
  const totalCount = pagination.total || 0;
  const totalPages = pagination.totalPages || 1;
  const handleDeleteConfirm = (reason: string) => {
    if (deleteTarget) {
      deleteCategory({ id: deleteTarget, deletionReason: reason });
    }
    setDeleteModalOpen(false);
    setDeleteTarget(null);
  };
  const contentOpacity = addCategoryOpen
    ? "opacity-50 pointer-events-none"
    : "";
  console.log("categories", editCategoryData);
  return (
    <div className="w-full">
      <div className={`transition-opacity duration-300 ${contentOpacity}`}>
        <div className="flex items-start justify-between py-4 ">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              Total Categories
            </span>
            <span className="text-sm  text-[#09090B]">{totalCount}</span>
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
              onClick={() => setAddCategoryOpen(true)}
            >
              Add Category
            </Button>
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="border-r">Category Name</TableHead>
                <TableHead className="border-r">Parent Category</TableHead>
                <TableHead className="border-r">Status</TableHead>
                <TableHead className="border-r">Image</TableHead>
                <TableHead className="border-r">Actions</TableHead>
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
                    Failed to load categories.
                  </TableCell>
                </TableRow>
              ) : categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center">
                    No results.
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category: any) => (
                  <TableRow key={category._id}>
                    <TableCell className="border-r">{category.name}</TableCell>
                    <TableCell className="border-r">
                      {category.parentCategory || "-"}
                    </TableCell>
                    <TableCell className="border-r">
                      <span
                        className={`${
                          category.isActive
                            ? "bg-[#14B8A6] rounded-4xl text-white px-2 py-1"
                            : "bg-[#D4D8DD] rounded-4xl text-[#4D545F] px-2 py-1"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>

                    <TableCell className="border-r">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          style={{ width: 40, height: 40, objectFit: "cover" }}
                        />
                      ) : (
                        "-"
                      )}
                    </TableCell>
                    <TableCell className="border-r">
                      <div className="flex flex-row items-center  gap-x-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            name="isActive"
                            checked={category.isActive}
                            onChange={() =>
                              patchCategory({
                                id: category._id,
                                data: { isActive: !category.isActive },
                              })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-10 h-5 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                          <div className="absolute left-[1px] top-[2px] bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
                        </label>
                        <PenLine
                          onClick={() => {
                            setEditCategoryId(category._id || "");
                            setAddCategoryOpen(true);
                          }}
                          className="h-4 w-4 cursor-pointer"
                          strokeWidth={1.25}
                        />
                        <Trash2
                          onClick={() => {
                            setDeleteTarget(category._id);
                            setDeleteModalOpen(true);
                          }}
                          className="h-4 w-4 cursor-pointer text-[#C51F1F]"
                          strokeWidth={1.25}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        <DeleteReasonModal
          open={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          data={"category"}
        />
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
      {addCategoryOpen && (
        <div className="fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-white rounded-l-lg shadow-lg overflow-y-auto">
          <AddCategory
            onClose={() => {
              setAddCategoryOpen(false);
              setEditCategoryId(null);
            }}
            initialData={editCategoryData?.data}
            isEdit={!!editCategoryId}
          />
        </div>
      )}
    </div>
  );
}
