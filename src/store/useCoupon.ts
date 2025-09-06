import { createCoupon, deleteCoupon, editCoupon, getAddCouponData, getCouponById, getCoupons, patchCoupon } from "@/api/couponApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useCouponService() {
    const queryClient = useQueryClient();

    const useGetCoupons = (params?: any) =>
        useQuery({
            queryKey: ["coupons", params],
            queryFn: () => getCoupons(params),
            staleTime: 0,
        });

    const useCreateCoupon = () =>
        useMutation({
            mutationFn: createCoupon,
            onSuccess: () => {
                toast.success("Coupon created successfully");
                queryClient.invalidateQueries({ queryKey: ["coupons"] });
            },
            onError: (error: any) => {
                toast.error(error?.message);
            },
        });

    const useDeleteCoupon = () =>
        useMutation({
            mutationFn: ({ id, deletionReason }: { id: string; deletionReason: string }) => deleteCoupon(id, deletionReason),
            onSuccess: () => {
                toast.success("Coupon deleted successfully");
                queryClient.invalidateQueries({ queryKey: ["coupons"] });
            },
            onError: (error: any) => {
                toast.error(error?.message);
            },
        });
    const usePatchCoupon = () =>
        useMutation({
            mutationFn: ({ id, data }: { id: string; data: any }) => patchCoupon(id, data),
            onSuccess: () => {
                toast.success("Coupon updated successfully");
                queryClient.invalidateQueries({ queryKey: ["coupons"] });
            },
            onError: (error: any) => {
                toast.error(error?.message);
            },
        });
    const useGetCouponById = (id: string) =>
        useQuery({
            queryKey: ["coupon", id],
            queryFn: () => getCouponById(id),
            enabled: !!id,
            staleTime: 0,
        });
    const useEditCoupon = () =>
        useMutation({
            mutationFn: ({ id, data }: { id: string; data: any }) => editCoupon(id, data),
            onSuccess: () => {
                toast.success("Coupon updated successfully");
                queryClient.invalidateQueries({ queryKey: ["coupons"] });
            },
            onError: (error: any) => {
                toast.error(error?.message);
            },
        });
     
   
    return {
        useGetCoupons,
        useCreateCoupon,
        useDeleteCoupon,
        usePatchCoupon,
        useGetCouponById,
        useEditCoupon,
       
    };
}
