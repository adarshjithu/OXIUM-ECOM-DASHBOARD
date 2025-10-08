import React from "react";

interface TabsProps {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ selectedTab, setSelectedTab }) => {
  const tabs = ["Basic Info", "Price & Inventory", "Variants", "Media", "SEO & Tags"];

  return (
    <div className="w-full mb-4">
      <ul className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <li
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`cursor-pointer px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
              selectedTab === tab
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-blue-100"
            }`}
          >
            {tab}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tabs;
