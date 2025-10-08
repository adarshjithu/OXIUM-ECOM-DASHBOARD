// components/Dashboard/MetricsSkeleton.tsx
import React from "react";

const MetricsSkeleton: React.FC<{ count?: number }> = ({ count = 7 }) => {
  // create an array with given count
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gray-200 w-10 h-10" />
            <div className="w-12 h-4 bg-gray-200 rounded" />
          </div>
          <div className="w-24 h-3 bg-gray-200 rounded mb-2" />
          <div className="w-16 h-6 bg-gray-200 rounded" />
        </div>
      ))}
    </div>
  );
};

export default MetricsSkeleton;
