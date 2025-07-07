import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCategories,
  createCategory,
  deleteCategory,
  patchCategory,
  getCategoryById,
  editCategory,
} from "@/api/categoriesApi";
import toast from "react-hot-toast";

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
        toast.success("Category created successfully");
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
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
        toast.success("Category deleted successfully");
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
      },
    });
  const usePatchCategory = () =>
    useMutation({
      mutationFn: ({ id, data }: { id: string; data: any }) =>
        patchCategory(id, data),
      onSuccess: () => {
        toast.success("Category updated successfully");
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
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
        toast.success("Category updated successfully");
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
      onError: (error: any) => {
        toast.error(error?.message);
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
