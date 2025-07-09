import axiosInstance from "./axiosintercepter";

export const getProducts = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/products`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const changeDealOfTheDay = async (data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(
      `/admin/products/deal-of-the-day`,
      data
    );
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const changeFeatured = async (data: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(
      `/admin/products/featured`,
      data
    );
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
