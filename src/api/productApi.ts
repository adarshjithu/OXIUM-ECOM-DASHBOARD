import { erroHandler } from "@/utils/errorHandler";
import axiosInstance from "./axiosintercepter";

export const getProducts = async (params: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/products`, { params });
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const getAllProducts = async (filter: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/admin/products`, { params: filter });
        return response.data;
    } catch (error: any) {
        return erroHandler(error);
    }
};
export const changeDealOfTheDay = async (data: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/products/deal-of-the-day`, data);
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const changeFeatured = async (data: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/products/featured`, data);
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const ToggleIsFeatured = async (productId: string): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/product/featured/${productId}`);
        return response.data;
    } catch (error: any) {
        return erroHandler(error)
    }
};
export const toggleIsActive = async (productId: string): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/product/status/${productId}`);
        return response.data;
    } catch (error: any) {
        return erroHandler(error)
    }
};
export const setDealOfTheDayProduct = async (productId: string): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/product/deal-of-the-day/${productId}`);
        return response.data;
    } catch (error: any) {
        return erroHandler(error)
    }
};
export const getProductImages = async (productId: string): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/product/images/${productId}`);
        return response.data;
    } catch (error: any) {
        return erroHandler(error)
    }
};
