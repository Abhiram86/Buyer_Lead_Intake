import ListClient from "./ListClient";
import Table from "./Table";
import { Buyer } from "./Buyer.type";

export default function List({ buyers }: { buyers: Buyer[] }) {
  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-between">
        <ListClient />
      </div>
      <div>
        <Table buyers={buyers} />
      </div>
    </div>
  );
}
