import { getReviews, updateReviewStatus } from "@/api/reviewApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetReviews = (params: any) => {
    return useQuery({ queryKey: ["reviews",params], queryFn: () => getReviews(params) });
};

export const useUpdateReviewStatus = () => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: (data: { reviewId: string; status: string }) =>
        updateReviewStatus(data.reviewId, data.status),
      onSuccess: () => {
        // invalidate review queries so UI updates
        queryClient.invalidateQueries({ queryKey: ["reviews"] });
      },
    });
  };