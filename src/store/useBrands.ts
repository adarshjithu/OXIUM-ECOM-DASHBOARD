import {
  createBrand,
  deleteBrand,
  editBrand,
  getBrandById,
  getBrands,
  patchBrand,
} from "@/api/brandsApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useBrandsService() {
  const queryClient = useQueryClient();

  const useGetBrands = (params?: any) =>
    useQuery({
      queryKey: ["brands", params],
      queryFn: () => getBrands(params),
      staleTime: 0,
    });

  const useCreateBrand = () =>
    useMutation({
      mutationFn: createBrand,
      onSuccess: () => {
        toast.success("Brand created successfully");
        queryClient.invalidateQueries({ queryKey: ["brands"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });

  const useDeleteBrand = () =>
    useMutation({
      mutationFn: ({
        id,
        deletionReason,
      }: {
        id: string;
        deletionReason: string;
      }) => deleteBrand(id, deletionReason),
      onSuccess: () => {
        toast.success("Brand deleted successfully");
        queryClient.invalidateQueries({ queryKey: ["brands"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  const usePatchBrand = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        patchBrand(id, data),
      onSuccess: () => {
        toast.success("Brand updated successfully");
        queryClient.invalidateQueries({ queryKey: ["brands"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  const useGetBrandById = (id: string) =>
    useQuery({
      queryKey: ["brand", id],
      queryFn: () => getBrandById(id),
      enabled: !!id,
      staleTime: 0,
    });
  const useEditBrand = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        editBrand(id, data),
      onSuccess: () => {
        toast.success("Brand updated successfully");
        queryClient.invalidateQueries({ queryKey: ["brands"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  return {
    useGetBrands,
    useCreateBrand,
    useDeleteBrand,
    usePatchBrand,
    useGetBrandById,
    useEditBrand,
  };
}
