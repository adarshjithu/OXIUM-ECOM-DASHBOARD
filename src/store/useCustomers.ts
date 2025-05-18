import { customerApi } from "@/api/customerApi";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  orders: number;
  amountSpent: number;
};
type CustomerResponse = {
  data: Customer[];
  totalCount: number;
};

export function useCustomers() {
  const getCustomers = (): UseQueryResult<CustomerResponse> => {
    return useQuery<CustomerResponse>({
      queryKey: ["customers"],
      queryFn: async () => {
        const response = await customerApi.getCustomers();
        return response;
      },
      staleTime: 0,
    });
  };

  return { getCustomers };
}
