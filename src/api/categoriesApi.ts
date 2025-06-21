import axiosInstance from "./axiosintercepter";

export const getCategories = async (params: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/categories/user`, { params });
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};