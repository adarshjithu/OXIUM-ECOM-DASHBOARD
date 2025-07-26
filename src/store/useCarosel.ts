import { createCarousel, deleteCarousel, getCarousel, updateCarousel } from "@/api/caroselApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const useCreateCarosel = () => {
    const queryClient = useQueryClient(); // ✅ This is valid

    return useMutation({
        mutationFn: (data) => createCarousel(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["carousel"] });
            toast.success("Carousel created successfully");
        },
        onError: (error: any) => {
            toast.error(error.message as string);
        },
    });
};
export const useDeleteCarousel = () => {
    const queryClient = useQueryClient(); // ✅ This is valid

    return useMutation({
        mutationFn: (id:string) => deleteCarousel(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["carousel"] });
            toast.success("Carousel deleted successfully");
        },
        onError: (error: any) => {
            toast.error(error.message as string);
        },
    });
};
export const useUpdateCarousel = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: any; data: any }) => updateCarousel(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["carousel"] });
            toast.success("Carousel successfully updated");
        },
        onError: (error: any) => {
            toast.error(error.message as string);
        },
    });
};

export default useCreateCarosel;

// Carousel fetch hook (still valid)
export const useGetCarousel = (params: any) => {
    return useQuery({
        queryKey: ["carousel"],
        queryFn: () => getCarousel(params),
    });
};
