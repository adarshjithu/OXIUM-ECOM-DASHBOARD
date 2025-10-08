import axiosInstance from "./axiosintercepter";

export const uploadImage = async (data: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.post(`/images/upload`, data);
        return response.data.url;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const deleteImage = async (data: any): Promise<any | null> => {
   
    try {
        const response = await axiosInstance.patch(`/images/delete`, data);
        return response.data.url;
    } catch (error: any) {
        throw error.response.data;
    }
};