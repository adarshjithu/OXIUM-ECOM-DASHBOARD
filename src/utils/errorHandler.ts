import axios from "axios";

export const erroHandler = (error: any) => {

    if (axios.isAxiosError(error)) {
        const axiosError = error;
        if (axiosError?.response?.data?.message) {
           return  (axiosError?.response?.data?.message);
        }
    }

     return ("An enexpected error occured" as string);
};