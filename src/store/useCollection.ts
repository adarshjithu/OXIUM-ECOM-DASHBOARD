import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";

export function useCollectionService() {
  const queryClient = useQueryClient();

  const useGetCollections = (params?: any) =>
    useQuery({
      queryKey: ["collections", params],
      queryFn: () => useGetCollections(params),
      staleTime: 0,
    });

  const useCreateCollection = () =>
    useMutation({
      mutationFn: useCreateCollection,
      onSuccess: () => {
        toast.success("Collection created successfully");
        queryClient.invalidateQueries({ queryKey: ["collections"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });

  const useDeleteCollection = () =>
    useMutation({
      mutationFn: ({
        id,
        deletionReason,
      }: {
        id: string;
        deletionReason: string;
      }) => useDeleteCollection(id, deletionReason),
      onSuccess: () => {
        toast.success("Collection deleted successfully");
        queryClient.invalidateQueries({ queryKey: ["collections"] });
      },
    });
  const usePatchCollection = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        usePatchCollection(id, data),
      onSuccess: () => {
        toast.success("Collection updated successfully");
        queryClient.invalidateQueries({ queryKey: ["collections"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  const useGetCollectionById = (id: string) =>
    useQuery({
      queryKey: ["collection", id],
      queryFn: () => useGetCollectionById(id),
      enabled: !!id,
      staleTime: 0,
    });
  const useEditCollection = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        useEditCollection(id, data),
      onSuccess: () => {
        toast.success("Collection updated successfully");
        queryClient.invalidateQueries({ queryKey: ["collections"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  return {
    useGetCollections,
    useCreateCollection,
    useDeleteCollection,
    usePatchCollection,
    useGetCollectionById,
    useEditCollection,
  };
}
