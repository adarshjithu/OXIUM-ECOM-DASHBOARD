import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCategories,
  createCategory,
  deleteCategory,
  patchCategory,
  getCategoryById,
  editCategory,
} from "@/api/categoriesApi";

export function useCategoriesService() {
  const queryClient = useQueryClient();

  const useGetCategories = (params?: any) =>
    useQuery({
      queryKey: ["categories", params],
      queryFn: () => getCategories(params),
      staleTime: 0,
    });

  const useCreateCategory = () =>
    useMutation({
      mutationFn: createCategory,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
    });

  const useDeleteCategory = () =>
    useMutation({
      mutationFn: ({
        id,
        deletionReason,
      }: {
        id: string;
        deletionReason: string;
      }) => deleteCategory(id, deletionReason),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
    });
  const usePatchCategory = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        patchCategory(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
    });
  const useGetCategoryById = (id: string) =>
    useQuery({
      queryKey: ["category", id],
      queryFn: () => getCategoryById(id),
      enabled: !!id,
      staleTime: 0,
    });
  const useEditCategory = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        editCategory(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
    });
  return {
    useGetCategories,
    useCreateCategory,
    useDeleteCategory,
    usePatchCategory,
    useGetCategoryById,
    useEditCategory,
  };
}
