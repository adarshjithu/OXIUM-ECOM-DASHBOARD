import { erroHandler } from "@/utils/errorHandler";
import axiosInstance from "./axiosintercepter";
import toast from "react-hot-toast";

export const getDashboard = async (params: any): Promise<any | null> => {
    try {
      const response = await axiosInstance.get(`/admin/dashboard`, { params });
      return response.data;
    } catch (error: any) {
      return erroHandler(error)
    }
  };
export const getRecentOrders = async (): Promise<any | null> => {
    try {
      const response = await axiosInstance.get(`/admin/dashboard/recent-orders`);
      return response.data;
    } catch (error: any) {
      const message =  erroHandler(error)
      toast.error(message)
      throw new Error(message)
    }
  };
export const getSalesByPeriod = async (): Promise<any | null> => {
    try {
      const response = await axiosInstance.get(`/admin/dashboard/sales-by-period`);
      return response.data;
    } catch (error: any) {
      const message =  erroHandler(error)
      toast.error(message)
      throw new Error(message)
    }
  };
export const getCustomerByPeriod = async (): Promise<any | null> => {
    try {
      const response = await axiosInstance.get(`/admin/dashboard/customer-by-period`);
      return response.data;
    } catch (error: any) {
      const message =  erroHandler(error)
      toast.error(message)
      throw new Error(message)
    }
  };