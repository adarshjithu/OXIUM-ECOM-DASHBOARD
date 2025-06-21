import { getCustomerById, getCustomers } from "@/api/customerApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useCustomerService() {
  const queryClient = useQueryClient();

  const useGetCustomers = (params?: any) =>
    useQuery({
      queryKey: ["customers", params],
      queryFn: () => getCustomers(params),
      staleTime: 0,
    });
  const useCustomerById = (id?: any) =>
    useQuery({
      queryKey: ["customer", id],
      queryFn: () => getCustomerById(id),
      staleTime: 0,
    });

  return {
    useGetCustomers,
    useCustomerById,
  };
}
