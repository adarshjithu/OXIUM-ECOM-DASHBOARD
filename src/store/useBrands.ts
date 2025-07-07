import {
  createBrand,
  deleteBrand,
  editBrand,
  getBrandById,
  getBrands,
  patchBrand,
} from "@/api/brandsApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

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
        queryClient.invalidateQueries({ queryKey: ["brands"] });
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
        queryClient.invalidateQueries({ queryKey: ["brands"] });
      },
    });
  const usePatchBrand = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        patchBrand(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["brands"] });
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
        queryClient.invalidateQueries({ queryKey: ["brands"] });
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
