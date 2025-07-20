import axios from "axios";

export const erroHandler = (error: any) => {

    if (axios.isAxiosError(error)) {
        const axiosError = error;
        if (axiosError?.response?.data?.message) {
           return  Promise.reject(axiosError?.response?.data?.message);
        }
    }

     return Promise.reject("An enexpected error occured" as string);
};