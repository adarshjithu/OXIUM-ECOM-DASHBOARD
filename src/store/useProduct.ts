import { changeDealOfTheDay, changeFeatured, getProducts } from "@/api/productApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useProductService() {
    const queryClient = useQueryClient();
    const useGetProducts = (params?: any) =>
        useQuery({
            queryKey: ["products", params],
            queryFn: () => getProducts(params),
            staleTime: 0,
        });
    const usePatchDeal = () =>
        useMutation({
            mutationFn: ({ data }: { data: any }) => changeDealOfTheDay(data),
            onSuccess: () => {
                toast.success("Product updated successfully");
                queryClient.invalidateQueries({ queryKey: ["products"] });
            },
            onError: (error: any) => {
                toast.error(error?.message);
            },
        });
    const usePatchFeature = () =>
        useMutation({
            mutationFn: ({ data }: { data: any }) => changeFeatured(data),
            onSuccess: () => {
                toast.success("Product updated successfully");
                queryClient.invalidateQueries({ queryKey: ["products"] });
            },
            onError: (error: any) => {
                toast.error(error?.message);
            },
        });
    return {
        useGetProducts,
        usePatchDeal,
        usePatchFeature,
    };
}
