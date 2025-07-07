import axiosInstance from "./axiosintercepter";

export const getCollections = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/collections`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const createCollection = async (data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.post(`/admin/collections`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const deleteCollection = async (
  id: string,
  deletionReason: string
): Promise<any | null> => {
  try {
    const response = await axiosInstance.delete(`/admin/collections/${id}`, {
      data: { deletionReason },
    });

    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const patchCollection = async (id: string, data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(`/admin/collections/${id}/status`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const getCollectionById = async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/collections/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
}
export const editCollection = async (id: string, data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.put(`/admin/collections/${id}`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
}