import axiosInstance from "./axiosintercepter";

export const getAttributes = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/product/attributes`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const createAttribute = async (data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.post(
      `/admin/product/attributes`,
      data
    );
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const deleteAttribute = async (
  id: string,
  deletionReason: string
): Promise<any | null> => {
  try {
    const response = await axiosInstance.delete(
      `/admin/product/attributes/${id}`,
      {
        data: { deletionReason },
      }
    );

    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const getAttributeById = async (id: string): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/product/attributes/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const editAttribute = async (
  id: string,
  data: any
): Promise<any | null> => {
  try {
    const response = await axiosInstance.put(
      `/admin/product/attributes/${id}`,
      data
    );
    return response.data;

  } catch (error: any) {
    throw error.response.data;
  }
};
