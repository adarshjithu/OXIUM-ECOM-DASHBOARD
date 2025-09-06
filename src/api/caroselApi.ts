import { erroHandler } from "@/utils/errorHandler";
import axiosInstance from "./axiosintercepter";
import toast from "react-hot-toast";

export const getCarousel = async (params: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/admin/carousel`, { params });
        return response.data;
    } catch (error: any) {
        const message = erroHandler(error);
        toast.error(message as string);

        throw error;
    }
};
export const createCarousel = async (data:any): Promise<any | null> => {
    try {
       
        const response = await axiosInstance.post(`/admin/carousel`,data,{headers:{
            "Content-Type":"multipart/form-data"
        }});
        return response.data;
    } catch (error: any) {
        const message = erroHandler(error);
        toast.error(message as string);

        throw error;
    }
};
export const updateCarousel = async (id:string,data:any): Promise<any | null> => {
    try {
       
        const response = await axiosInstance.put(`/admin/carousel/${id}`,data,{headers:{
            "Content-Type":"multipart/form-data"
        }});
        return response.data;
    } catch (error: any) {
        const message = erroHandler(error);
        toast.error(message as string);

        throw error;
    }
};
export const deleteCarousel = async (id:string): Promise<any | null> => {
    try {
       
        const response = await axiosInstance.delete(`/admin/carousel/${id}`);
        return response.data;
    } catch (error: any) {
        const message = erroHandler(error);
        toast.error(message as string);

        throw error;
    }
};


export const getAllCollections = async (): Promise<any | null> => {
    try {
       
        const response = await axiosInstance.get(`/admin/carousel/collections`);
        return response.data;
    } catch (error: any) {
        const message = erroHandler(error);
        toast.error(message as string);

        throw error;
    }
};


