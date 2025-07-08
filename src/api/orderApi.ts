import axiosInstance from "./axiosintercepter";

export const getOrders = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/orders`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
