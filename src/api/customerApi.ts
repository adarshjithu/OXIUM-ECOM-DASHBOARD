import axiosInstance from "./axiosintercepter";

export const getCustomers = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/user`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const getCustomerById = async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/user/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const deleteUser = async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.delete(`/admin/user/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const blockUser = async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(`/admin/user/block/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
