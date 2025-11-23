import axios from "axios";
import toast from "react-hot-toast";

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
            return Promise.reject(axiosError?.response?.data?.message);
        }
    }

    return Promise.reject("An enexpected error occured" as string);
};

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("ecom-admin-token");
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const message = error.response?.data?.message || "An unexpected error occurred";
        console.log(message, "message");
        if (
            message === "Session expired" ||
            message === "Unauthorized: No access token" ||
            message === "Unauthorized: Access token missing" ||
            message === "Unauthorized: Role not permitted"
        ) {
            localStorage.removeItem("adminInfo");
            location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export const ErrorHandler = (error: any) => {
    if (axios.isAxiosError(error)) {
        const axiosError = error;
        if (axiosError?.response?.data?.message) {
            return axiosError?.response?.data?.message;
        }
    }

    return "Internal Server Error";
};
