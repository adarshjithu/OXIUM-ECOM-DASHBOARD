import { discountApi } from "@/api/discountApi";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

type Discount = {
  id: string;
  offer: string;
  description: string;
  status: string;
  method: string;
  type: string;
  typeDes: string;
  used: number;
};
type DiscountResponse = {
  data: Discount[];
  totalCount: number;
};
export function useDiscount() {
  const getDiscounts = (): UseQueryResult<DiscountResponse> => {
    return useQuery<DiscountResponse>({
      queryKey: ["discounts"],
      queryFn: async () => {
        const response = await discountApi.getDiscounts();
        return response;
      },
      staleTime: 0,
    });
  };

  return { getDiscounts };
}
