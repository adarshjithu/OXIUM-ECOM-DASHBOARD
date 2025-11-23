import axiosInstance, { erroHandler } from "./axiosintercepter";

export const getOrders = async (params: any): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/orders`, { params });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
export const updateOrderStatus = async (orderId:string,status:string): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(`/admin/orders/${orderId}`,{status:status} );
    return response.data;
  } catch (error: any) {
   return erroHandler(error)
  }
};
export const getOrderById = async (orderId:string): Promise<any | null> => {
  try {
    const response = await axiosInstance.get(`/admin/orders/${orderId}` );
    return response.data;
  } catch (error: any) {
   return erroHandler(error)
  }
};
export const updatePaymentStatus = async (orderId:string,status:string): Promise<any | null> => {
  try {
    const response = await axiosInstance.patch(`/admin/orders/payment-status/${orderId}`,{status:status} );
    return response.data;
  } catch (error: any) {
   return erroHandler(error)
  }
};
