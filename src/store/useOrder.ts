import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import orderApi from "../api/ordersApi";

type Order = {
  id: string;
  customerName: string;
  totalAmount: number;
  status: string;
  date: string;
};

type OrderResponse = {
  data: Order[];
  totalCount: number;
};

export function useOrder() {
  const getOrders = (): UseQueryResult<OrderResponse> => {
    return useQuery<OrderResponse>({
      queryKey: ["orders"],
      queryFn: async () => {
        const response = await orderApi.getOrders();
        return response;
      },
      staleTime: 0,
    });
  };

  return { getOrders };
}
