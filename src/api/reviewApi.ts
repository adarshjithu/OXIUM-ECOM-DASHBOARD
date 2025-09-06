import { erroHandler } from "@/utils/errorHandler";
import toast from "react-hot-toast";
import axiosInstance from "./axiosintercepter";

export const getReviews = async (params: any): Promise<any | null> => {
    try {
      const response = await axiosInstance.get(`/admin/reviews`, { params });
      return response.data;
    } catch (error: any) {
      const message =  erroHandler(error);
      toast.error(message);
      throw error;
    }
  };

export const updateReviewStatus = async (reviewId:string,status:string): Promise<any | null> => {

    console.log(reviewId,status)
    try {
      const response = await axiosInstance.put(`/admin/reviews/${reviewId}/status`,{status:status});
      return response.data;
    } catch (error: any) {
      const message =  erroHandler(error);
      toast.error(message);
      throw error;
    }
  };