import React from "react";
import { Input } from "@/shared/components/ui/input";
import { Search } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { useSearchParams } from "@/shared/hooks";

interface SearchBarProps {
  placeholder: string;
  width?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  width = "w-full",
}) => {
  const { searchParams, replace, createSearchParams } = useSearchParams();
  const query = searchParams.get("query") || "";

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = createSearchParams();
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    replace(`?${params.toString()}`);
  }, 300);

  return (
    <div className="relative flex flex-1 flex-shrink-0 w-full">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <Input
        onChange={(e) => handleSearch(e.target.value)}
        className={`${width} rounded-md py-5 pl-10 text-sm outline-2 placeholder:text-gray-500`}
        placeholder={placeholder}
        defaultValue={query}
      />
      <Search className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900 dark:peer-focus:text-white" />
    </div>
  );
};
