import axiosInstance from "./axiosintercepter";

export const getProducts = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/products`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
