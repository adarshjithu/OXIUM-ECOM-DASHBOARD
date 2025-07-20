import { blockUser, deleteUser, getCustomerById, getCustomers } from "@/api/customerApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useCustomerService() {
    const queryClient = useQueryClient();

    // useCustomerService.ts or wherever your hook lives
    const useUserDelete = () => {
        return useMutation({
            mutationFn: (id: string) => deleteUser(id),
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ["customers"] });
            },
            onError: (error: any) => toast.error(error?.message),
        });
    };
    const useUserBlock = () => {
        const queryClient = useQueryClient();

        return useMutation({
            mutationFn: (id: string) => blockUser(id),
            onSuccess: (data: any) => {
                const updatedUser = data?.data;

                // Update all cached "customers" queries
                const queries = queryClient.getQueriesData({ queryKey: ["customers"] });

                queries.forEach(([queryKey, oldData]: any) => {
                    if (!oldData || !oldData.data) return;

                    const updatedData = {
                        ...oldData,
                        data: oldData.data.map((user: any) => (user._id === updatedUser._id ? { ...user, isBlocked: !user.isBlocked } : user)),
                    };

                    queryClient.setQueryData(queryKey, updatedData);
                });

                toast.success("User status updated");
            },
            onError: (error: any) => {
                toast.error(error?.message || "Something went wrong");
            },
        });
    };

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
        useUserDelete,
        useUserBlock,
    };
}
