"use client";

import { Search, Plus, FileDown } from "lucide-react";
import Button from "../Button";
import useCSV from "@/hooks/useCsv";
import { useEffect, useRef } from "react";
import { useBuyer } from "@/context/buyerContext";
import { useRouter } from "next/navigation";

export default function ListClient() {
  const { buyers } = useBuyer();
  const { data, setData, exportCSV } = useCSV();
  const navigate = useRouter();
  const searchQuery = useRef<HTMLInputElement | null>(null);
  useEffect(() => setData(buyers), [data, setData]);
  const handleSearch = async () => {
    if (searchQuery.current) {
      console.log(searchQuery.current.value);
      navigate.push(`/buyers?search=${searchQuery.current.value}`);
    }
  };
  return (
    <>
      <div className="flex-1 bg-white z-10 flex w-full items-center">
        <input
          ref={searchQuery}
          type="search"
          placeholder="Search"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          className="peer w-full max-w-2xl px-2 py-1 focus:outline-none ring-black focus:ring rounded-l-md border border-r-0 border-neutral-200"
          name=""
          id=""
        />
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          onClick={handleSearch}
          className="peer-focus:ring px-2 py-2 rounded-r-md border border-l-0 bg-black border-black"
        >
          <Search size={16} color="white" />
        </div>
      </div>
      <Button
        router={{ href: "/buyers/new" }}
        className="min-w-max flex items-center gap-1"
        variant="secondary"
      >
        <Plus size={16} />
        <p className="hidden sm:block">Add Buyer</p>
      </Button>
      <Button
        onClick={() => exportCSV()}
        className="min-w-max flex items-center gap-1"
        variant="primary"
      >
        <FileDown size={16} />
        <p className="hidden sm:block">Export CSV</p>
      </Button>
    </>
  );
}
