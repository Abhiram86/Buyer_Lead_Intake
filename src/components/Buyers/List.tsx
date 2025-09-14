import { Buyer } from "./Buyer.type";
import ListClient from "./ListClient";
import Table from "./Table";

export default function List({ data }: { data: Buyer[] }) {
  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-between">
        <ListClient data={data} />
      </div>
      <div>
        <Table buyers={data} />
      </div>
    </div>
  );
}
