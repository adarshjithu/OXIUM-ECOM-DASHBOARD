import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Ecom from "../assets/Ecom.svg";
import Admin from "../assets/admin.png";
import { adminLogin, login } from "@/api/authApi";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { setAdminCredentials } from "@/redux/slices/adminAuthSlice";
import toast from "react-hot-toast";
import type { RootState } from "@/redux/store";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [credential, setCredential] = useState("");
    const [password, setPassword] = useState("");
    const navigation = useNavigate();
    const dispatch = useDispatch();

    const admin =  useSelector((data:RootState)=>data.admin.adminInfo)
    console.log(admin,'admin')

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleLogin = async () => {
        try {
            const response = await adminLogin({ credential, password });
               
            if (response.success) {
                
                
                localStorage.setItem("ecom-admin-token", response?.token);
                dispatch(setAdminCredentials(response?.user));
                navigation("/");
            }

        } catch (error) {}
    };

    // useEffect(() => {
    //     const user = localStorage.getItem("ecom-admin-token");
    //     if (user) {
    //         navigation("/dashboard");
    //     }
    // }, []);

    return (
        <div className="min-h-screen bg-white flex">
            {/* Left Section - Illustration */}
            <div className="flex-1 flex items-center justify-center p-8">
                <img src={Admin} alt="Illustration" className="w-100" />
            </div>

            {/* Right Section - Login Form */}
            <div className="flex flex-1  p-8 bg-[#EFEFEF] m-2 rounded-lg">
                <div className="w-full">
                    <div>
                        {/* Logo */}
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-[#0D2C8D] rounded-lg flex items-center justify-center mr-3">
                                <img src={Ecom} alt="Logo" className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-medium text-[#0D2C8D]">E-COM</span>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center h-full">
                        {/* Form Header */}
                        <div className="mb-8">
                            <h1 className="text-2xl font-semibold text-center text-gray-900 mb-2">Sign in to your account</h1>
                            <p className="text-[#71717A] text-sm font-normal max-w-11/12 text-center">Use your email and password to access your account</p>
                            {/* Form */}
                            <div className="space-y-6">
                                {/* Email Field */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={credential}
                                        onChange={(e) => setCredential(e.target.value)}
                                        placeholder="Enter email"
                                        className="w-full px-4 py-2 border border-[#E4E4E7] bg-[#FFFFFF] rounded-lg placeholder:text-xs"
                                    />
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full px-4 py-2 border border-[#E4E4E7] bg-[#FFFFFF] rounded-lg pr-10 placeholder:text-xs"
                                        />
                                        <button type="button" onClick={togglePasswordVisibility} className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                            {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                                        </button>
                                    </div>
                                    <div className="text-right mt-2">
                                        <button className="text-sm text-[#0D2C8D]">Forgot your password?</button>
                                    </div>
                                </div>

                                {/* Sign In Button */}
                                <button onClick={handleLogin} className="w-full cursor-pointer bg-[#0D2C8D] text-white py-2 px-4 rounded-lg text-sm font-medium">
                                    Sign In
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
