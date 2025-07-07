import axiosInstance from "./axiosintercepter";

export const getBrands = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/brands`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const createBrand = async (data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.post(`/admin/brands`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const deleteBrand = async (
  id: string,
  deletionReason: string
): Promise<any | null> => {
  try {
    const response = await axiosInstance.delete(`/admin/brands/${id}`, {
      data: { deletionReason },
    });

    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const patchBrand = async (
  id: string,
  data: any
): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(
      `/admin/brands/${id}/status`,
      data
    );
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const getBrandById = async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/brands/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const editBrand = async (id: string, data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.put(`/admin/brands/${id}`, data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
