import { Plus, Search } from "lucide-react";
import { Buyer } from "./Buyer.type";
import Table from "./Table";
import Button from "../Button";

export default function List({ data }: { data: Buyer[] }) {
  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-between">
        <div className="flex-1 flex w-full items-center">
          <input
            type="search"
            placeholder="Search"
            className="peer w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-l-md border border-r-0 border-neutral-200"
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
          variant="primary"
        >
          <Plus size={16} />
          <p>Add Buyer</p>
        </Button>
      </div>
      <div>
        <Table buyers={data} />
      </div>
    </div>
  );
}
