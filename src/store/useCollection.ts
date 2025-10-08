import { createCollection, deleteCollection, editCollection, getCollectionById, getCollections, patchCollection } from "@/api/collectionApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";


export function useCollectionService() {
    const queryClient = useQueryClient();

    const useGetCollections = (params?: any) =>
        useQuery({
            queryKey: ["collections", params],
            queryFn: () => getCollections(params), // ✅ API function
            staleTime: 0,
        });

    const useCreateCollection = () =>
        useMutation({
            mutationFn: createCollection, // ✅ API function
            onSuccess: () => {
                toast.success("Collection created successfully");
                queryClient.invalidateQueries({ queryKey: ["collections"] });
            },
            onError: (error: any) => toast.error(error?.message),
        });

    const useDeleteCollection = () =>
        useMutation({
            mutationFn: ({ id, deletionReason }: { id: string; deletionReason: string }) => deleteCollection(id, deletionReason), // ✅ API function
            onSuccess: () => {
                toast.success("Collection deleted successfully");
                queryClient.invalidateQueries({ queryKey: ["collections"] });
            },
            onError: (error: any) => toast.error(error?.message),
        });

    const usePatchCollection = () =>
        useMutation({
            mutationFn: ({ id, data }: { id: string; data: any }) => patchCollection(id, data), // ✅ API function
            onSuccess: () => {
                toast.success("Collection updated successfully");
                queryClient.invalidateQueries({ queryKey: ["collections"] });
            },
            onError: (error: any) => toast.error(error?.message),
        });

    const useGetCollectionById = (id: string) =>
        useQuery({
            queryKey: ["collection", id],
            queryFn: () => getCollectionById(id), // ✅ API function
            enabled: !!id,
            staleTime: 0,
        });

    const useEditCollection = () =>
        useMutation({
            mutationFn: ({ id, data }: { id: string; data: any }) => editCollection(id, data), // ✅ API function
            onSuccess: () => {
                toast.success("Collection updated successfully");
                queryClient.invalidateQueries({ queryKey: ["collections"] });
            },
            onError: (error: any) => toast.error(error?.message),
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
