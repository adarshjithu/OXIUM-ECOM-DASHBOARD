import React from "react";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    page: number;
    total: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    className?: string;
}

const Pagination: React.FC<PaginationProps> = ({ page, total, pageSize, onPageChange, className }) => {
    const totalPages = Math.ceil(total / pageSize);

    // Calculate page numbers to show (max 5)
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);

    return (
        <div className={`flex items-center space-x-2 ${className || ""}`}>
            <Button
                variant="outline"
                size="sm"
                className="bg-white border-gray-300 hover:bg-gray-50 rounded-full shadow-sm px-4 py-2 text-base font-semibold transition-all"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
            >
                <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
            {pages.map((p) => (
                <Button
                    key={p}
                    variant={page === p ? "default" : "outline"}
                    size="sm"
                    onClick={() => onPageChange(p)}
                    className={
                        page === p
                            ? "bg-blue-600 text-white rounded-full shadow-md px-4 py-2 text-base font-bold"
                            : "bg-white border-gray-300 hover:bg-blue-100 rounded-full shadow-sm px-4 py-2 text-base font-semibold"
                    }
                >
                    {p}
                </Button>
            ))}
            <Button
                variant="outline"
                size="sm"
                className="bg-white border-gray-300 hover:bg-gray-50 rounded-full shadow-sm px-4 py-2 text-base font-semibold transition-all"
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
            >
                Next <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
};

export default Pagination;
