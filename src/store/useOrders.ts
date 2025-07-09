import { getOrders } from "@/api/orderApi";
import { useQuery } from "@tanstack/react-query";

export function useOrderService() {
  const useGetOrders = (params?: any) =>
    useQuery({
      queryKey: ["orders", params],
      queryFn: () => getOrders(params),
      staleTime: 0,
    });
  return {
    useGetOrders,
  };
}
