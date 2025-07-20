import { useEffect, useState } from "react";
import { Search } from "lucide-react"; // or your icon source

type SearchInputProps = {
  setSearch: (query: string) => void;
};

const SearchInput = ({ setSearch }: SearchInputProps) => {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(inputValue.trim());
    }, 400); // 400ms debounce

    return () => clearTimeout(handler);
  }, [inputValue, setSearch]);

  return (
    <div className="relative flex-1 max-w-md">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
      <input
        type="text"
        placeholder="Search products..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
};

export default SearchInput;
