"use client";

import { Search, Plus, FileDown } from "lucide-react";
import Button from "../Button";
import useCSV from "@/hooks/useCsv";
import { useEffect } from "react";
import { useBuyer } from "@/context/buyerContext";

export default function ListClient() {
  const { buyers } = useBuyer();
  const { data, setData, exportCSV } = useCSV();
  useEffect(() => setData(buyers), [data, setData]);
  return (
    <>
      <div className="flex-1 bg-white z-10 flex w-full items-center">
        <input
          type="search"
          placeholder="Search"
          className="peer w-full max-w-2xl px-2 py-1 focus:outline-none ring-black focus:ring rounded-l-md border border-r-0 border-neutral-200"
          name=""
          id=""
        />
        <div className="peer-focus:ring px-2 py-2 rounded-r-md border border-l-0 bg-black border-black">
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
