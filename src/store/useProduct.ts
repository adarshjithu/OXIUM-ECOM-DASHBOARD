
import { getProducts } from "@/api/productApi";
import { useQuery } from "@tanstack/react-query";

export function useProductService() {
  const useGetProducts= (params?: any) =>
    useQuery({
      queryKey: ["products", params],
      queryFn: () => getProducts(params),
      staleTime: 0,
    });
  return {
    useGetProducts
  };
}
