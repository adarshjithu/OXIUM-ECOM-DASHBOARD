import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCollections,
  createCollection,
  deleteCollection,
  patchCollection,
  getCollectionById,
  editCollection,
} from "@/api/collectionApi";

export function useCollectionService() {
  const queryClient = useQueryClient();

  const useGetCollections = (params?: any) =>
    useQuery({
      queryKey: ["collections", params],
      queryFn: () => getCollections(params),
      staleTime: 0,
    });

  const useCreateCollection = () =>
    useMutation({
      mutationFn: createCollection,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["collections"] });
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
      }) => deleteCollection(id, deletionReason),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["collections"] });
      },
    });
  const usePatchCollection = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        patchCollection(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["collections"] });
      },
    });
  const useGetCollectionById = (id: string) =>
    useQuery({
      queryKey: ["collection", id],
      queryFn: () => getCollectionById(id),
      enabled: !!id,
      staleTime: 0,
    });
  const useEditCollection = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        editCollection(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["collections"] });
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
