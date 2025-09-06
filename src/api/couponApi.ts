import axiosInstance from "./axiosintercepter";

export const getCoupons = async (params: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/admin/coupons`, { params });
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};

export const createCoupon = async (data: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.post(`/admin/coupons`, data);
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const deleteCoupon = async (id: string, deletionReason: string): Promise<any | null> => {
    try {
        const response = await axiosInstance.delete(`/admin/coupons/${id}`, {
            data: { deletionReason },
        });

        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const patchCoupon = async (id: string, data: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.patch(`/admin/coupons/toggle/${id}`, data);
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const getCouponById = async (id: string): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/admin/coupons/${id}`);
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const editCoupon = async (id: string, data: any): Promise<any | null> => {
    try {
        const response = await axiosInstance.put(`/admin/coupons/${id}`, data);
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
export const getAddCouponData = async (couponId:string): Promise<any | null> => {
    try {
        const response = await axiosInstance.get(`/admin/coupons/add-data?couponId=${couponId}`);
        
        return response.data;
    } catch (error: any) {
        throw error.response.data;
    }
};
