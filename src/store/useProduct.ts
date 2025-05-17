import productApi from "@/api/productApi";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

type Product = {
  id: string;
  name: string;
  stock: {
    onHand: number;
    min: number;
    max: number;
  };
  price: {
    actual: number;
    offer: number;
  };
  createdDate: string;
  category: string;
  dealOfTheDay: boolean;
};

type ProductResponse = {
  data: Product[];
  totalCount: number;
};

export function useProduct() {
  const getProducts = (): UseQueryResult<ProductResponse> => {
    return useQuery<ProductResponse>({
      queryKey: ["products"],
      queryFn: async () => {
        const response = await productApi.getProducts();
        return response;
      },
      staleTime: 0,
    });
  };

  return { getProducts };
}
