import axiosInstance from "./axiosintercepter";

export const getCustomers = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/user`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};