import {
  createAttribute,
  deleteAttribute,
  editAttribute,
  getAttributeById,
  getAttributes,
} from "@/api/attributeApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useAttributeService() {
  const queryClient = useQueryClient();

  const useGetAttributes = (params?: any) =>
    useQuery({
      queryKey: ["attributes", params],
      queryFn: () => getAttributes(params),
      staleTime: 0,
    });

  const useCreateAttribute = () =>
    useMutation({
      mutationFn: createAttribute,
      onSuccess: () => {
        toast.success("Attribute created successfully");
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
      },
    });

  const useDeleteAttribute = () =>
    useMutation({
      mutationFn: ({
        id,
        deletionReason,
      }: {
        id: string;
        deletionReason: string;
      }) => deleteAttribute(id, deletionReason),
      onSuccess: () => {
        toast.success("Attribute deleted successfully");
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      }
    });

  const useGetAttributeById = (id: string) =>
    useQuery({
      queryKey: ["attribute", id],
      queryFn: () => getAttributeById(id),
      enabled: !!id,
      staleTime: 0,
    });
  const useEditAttribute = () =>
    useMutation({
    
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        editAttribute(id, data),
      onSuccess: () => {
        toast.success("Attribute updated successfully");
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  return {
    useCreateAttribute,
    useGetAttributes,
    useGetAttributeById,
    useEditAttribute,
    useDeleteAttribute,
  };
}
