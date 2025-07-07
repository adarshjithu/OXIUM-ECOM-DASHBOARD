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
import { useCollectionService } from "@/store/useCollection";
import {
  ArrowDownWideNarrow,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Settings2,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Collections() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [editCollectionId, setEditCollectionId] = useState<string | null>(null);
  const {
    useGetCollections,
    useDeleteCollection,
    usePatchCollection,
    useGetCollectionById,
  } = useCollectionService();
  const { mutate: patchCollection } = usePatchCollection();
  const { data, isLoading, isError } = useGetCollections({
    page,
    limit,
  });
  const { data: editCollectionData, isLoading: isEditLoading } =
    useGetCollectionById(editCollectionId || "");
  const { mutate: deleteCollection } = useDeleteCollection();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const collections = data?.data.docs || [];
  const pagination = data?.data || {};
  const totalCount = pagination.totalDocs || 0;
  const totalPages = pagination.totalPages || 1;
  const handleDeleteConfirm = (reason: string) => {
    if (deleteTarget) {
      deleteCollection({ id: deleteTarget, deletionReason: reason });
    }
    setDeleteModalOpen(false);
    setDeleteTarget(null);
  };
  console.log("collections", editCollectionData);
  return (
    <div className="w-full">
      <div className={`transition-opacity duration-300`}>
        <div className="flex items-start justify-between py-4 ">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#4E575C]">
              Total Collections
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
              onClick={() => {
                navigate("/collections/add");
              }}
            >
              Create new Collection
            </Button>
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="border-r">Collection Name</TableHead>
                <TableHead className="border-r">Type</TableHead>
                <TableHead className="border-r">Status</TableHead>
                <TableHead className="border-r">Visibility</TableHead>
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
                    Failed to load collections.
                  </TableCell>
                </TableRow>
              ) : collections.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center">
                    No results.
                  </TableCell>
                </TableRow>
              ) : (
                collections.map((collection: any) => (
                  <TableRow key={collection._id}>
                    <TableCell className="border-r capitalize">
                      {collection.title}
                    </TableCell>
                    <TableCell className="border-r capitalize">
                      {collection.collection_type || "-"}
                    </TableCell>
                    <TableCell className="border-r">
                      <span
                        className={`${
                          collection.status === "active"
                            ? "bg-[#14B8A6] rounded-4xl text-white px-2 py-1"
                            : "bg-[#D4D8DD] rounded-4xl text-[#4D545F] px-2 py-1"
                        }`}
                      >
                        {collection.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell className="border-r capitalize">
                      {collection.visibility || "-"}
                    </TableCell>
                    <TableCell className="border-r">
                      <div className="flex flex-row items-center  gap-x-2">
                        <PenLine
                          onClick={() => {
                            setEditCollectionId(collection._id || "");
                          }}
                          className="h-4 w-4 cursor-pointer"
                          strokeWidth={1.25}
                        />
                        <Trash2
                          onClick={() => {
                            setDeleteTarget(collection._id);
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
          data={"collection"}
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
    </div>
  );
}
