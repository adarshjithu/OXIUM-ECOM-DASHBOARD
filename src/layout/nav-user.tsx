// src/layout/components/nav-user.tsx
import React, { useState, useRef, useEffect } from "react";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";

interface NavUserProps {
    user: {
        name: string;
        email: string;
        avatar?: string;
    };
}

export const NavUser = ({ user }: NavUserProps) => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("adminInfo");
        navigate("/login");
    };

    return (
        <div className="relative w-full" ref={dropdownRef}>
            <SidebarMenu>
                {/* Profile Button */}
                <SidebarMenuItem>
                    <SidebarMenuButton
                        size="lg"
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="flex items-center w-full justify-between px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-sm font-medium text-gray-600">{user.name.charAt(0)}</span>
                                )}
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="font-semibold text-gray-900 text-sm">{user.name}</span>
                                <span className="text-xs text-gray-500 truncate">{user.email}</span>
                            </div>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>

            {/* Dropdown Menu */}
            <div
                className={`absolute left-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-200 ${
                    isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
            >
                {/* User Details */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                        {user.avatar ? (
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-base font-medium text-gray-600">{user.name.charAt(0)}</span>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-gray-900">{user.name}</span>
                        <span className="text-xs text-gray-500 truncate">{user.email}</span>
                    </div>
                </div>

                {/* Logout Button */}
                <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-600 font-semibold hover:bg-red-50 transition">
                    Logout
                </button>
            </div>
        </div>
    );
};
