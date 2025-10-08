import axios from "axios";

declare global {
    interface ImportMetaEnv {
        readonly VITE_APP_AWS_API_URL: string;
    }

    interface ImportMeta {
        readonly env: ImportMetaEnv;
    }
}

const baseURL = import.meta.env.VITE_APP_AWS_API_URL;

const axiosInstance = axios.create({
    baseURL,
    withCredentials: true, 
});

export default axiosInstance;



export const erroHandler = (error: any) => {

    if (axios.isAxiosError(error)) {
        const axiosError = error;
        if (axiosError?.response?.data?.message) {
           return  Promise.reject(axiosError?.response?.data?.message);
        }
    }

     return Promise.reject("An enexpected error occured" as string);
};
