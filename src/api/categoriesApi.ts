import axiosInstance from "./axiosintercepter";

export const getCategories = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/categories`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const createCategory = async (data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.post(`/admin/categories`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const deleteCategory = async (
  id: string,
  deletionReason: string
): Promise<any | null> => {
  try {
    const response = await axiosInstance.delete(`/admin/categories/${id}`, {
      data: { deletionReason },
    });

    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const patchCategory= async (id: string, data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(`/admin/categories/${id}/status`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const getCategoryById=async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/categories/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
}
export const editCategory=async (id: string, data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.put(`/admin/categories/${id}`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
}