import { ArrowDownWideNarrow, Filter } from "lucide-react";
import React, { useState } from "react";

export default function SortAndFilter({ setSortOrder, order, sortBy,setSortBy ,filters,setFilters}: any) {


    const toggleFilter = (key: keyof typeof filters) => {
        const updated = { ...filters, [key]: !filters[key] };
        setFilters(updated);
    };



    return (
        <div className="flex items-center gap-2">
            {/* Filter Dropdown */}
            <div className="relative group">
                <button className="flex items-center gap-1 px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                    Filter
                </button>
                <div className="absolute right-0 z-10 hidden w-48 mt-1 bg-white border border-gray-200 rounded-md shadow-lg group-hover:block">
                    <div className="p-2 space-y-1">
                        <label className="flex items-center px-2 py-1 text-sm hover:bg-gray-100 rounded cursor-pointer">
                            <input
                                type="checkbox"
                                className="mr-2 rounded text-blue-600"
                                checked={filters.isFreeShipping}
                                onChange={() => toggleFilter("isFreeShipping")}
                            />
                            Free Shipping
                        </label>
                        <label className="flex items-center px-2 py-1 text-sm hover:bg-gray-100 rounded cursor-pointer">
                            <input
                                type="checkbox"
                                className="mr-2 rounded text-blue-600"
                                checked={filters.isFeatured}
                                onChange={() => toggleFilter("isFeatured")}
                            />
                            Featured Only
                        </label>
                    </div>
                </div>
            </div>

            {/* Sort Dropdown */}
            <div className="relative group">
                <button className="flex items-center gap-1 px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                    <ArrowDownWideNarrow className="w-4 h-4" />
                    Sort
                </button>
                <div className="absolute right-0 z-10 hidden w-48 mt-1 bg-white border border-gray-200 rounded-md shadow-lg group-hover:block">
                    <div className="p-2">
                        <h3 className="px-2 py-1 text-sm font-medium text-gray-700">Sort By</h3>
                        <ul className="space-y-1">
                            {["Name", "Price", "Date"].map((option) => (
                                <li key={option}>
                                    <div className="px-2 py-1 text-sm hover:bg-gray-100 rounded cursor-pointer" onClick={() => setSortBy(option.toLocaleLowerCase())}>
                                        {option}
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-2 pt-2 border-t">
                            <h3 className="px-2 py-1 text-sm font-medium text-gray-700">Order</h3>
                            <div className="flex gap-2 px-2">
                                <button
                                    className={`px-2 py-1 text-sm rounded ${order === "asc" ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"}`}
                                    onClick={() => setSortOrder("asc")}
                                >
                                    Asc
                                </button>
                                <button
                                    className={`px-2 py-1 text-sm rounded ${order === "desc" ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"}`}
                                    onClick={() => setSortOrder("desc")}
                                >
                                    Desc
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
