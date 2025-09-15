import type { Buyer } from "./Buyer.type";
import TableClientRow from "./TableClient";

export default function Table({
  buyers,
  fromInput = false,
}: {
  buyers: Buyer[];
  fromInput?: boolean;
}) {
  return (
    <div className="overflow-x-auto overflow-auto bg-white rounded-md border">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100 text-left">
          <tr className="text-sm font-medium">
            {!fromInput && <th className="px-3 py-1">Action</th>}
            {/* <th className="px-3 py-1">id</th> */}
            <th className="px-3 py-1">Name</th>
            <th className="px-3 py-1">Email</th>
            <th className="px-3 py-1">Phone</th>
            <th className="px-3 py-1">City</th>
            <th className="px-3 py-1">Property Type</th>
            <th className="px-3 py-1">BHK</th>
            <th className="px-3 py-1">Purpose</th>
            <th className="px-3 py-1">Budget</th>
            <th className="px-3 py-1">Timeline</th>
            <th className="px-3 py-1">Source</th>
            <th className="px-3 py-1">Status</th>
            <th className="px-3 py-1">Tags</th>
            <th className="px-3 py-1">Notes</th>
            {!fromInput && <th className="px-3 py-1">Updated</th>}
          </tr>
        </thead>
        <tbody>
          {buyers.map((buyer, index) => (
            <TableClientRow
              fromInput={fromInput}
              buyer={buyer}
              index={index}
              key={buyer.id ?? index}
            >
              {/* <td className="px-3 py-1">{buyer.id}</td> */}
              <td className="px-3 py-1">{buyer.fullName}</td>
              <td className="px-3 py-1">{buyer.email ?? "-"}</td>
              <td className="px-3 py-1">{buyer.phone}</td>
              <td className="px-3 py-1">{buyer.city}</td>
              <td className="px-3 py-1">{buyer.propertyType}</td>
              <td className="px-3 py-1">{buyer.bhk ?? "-"}</td>
              <td className="px-3 py-1">{buyer.purpose}</td>
              <td className="px-3 py-1">
                {buyer.budgetMin ?? "-"} - {buyer.budgetMax ?? "-"}
              </td>
              <td className="px-3 py-1">{buyer.timeline ?? "-"}</td>
              <td className="px-3 py-1">{buyer.source ?? "-"}</td>
              <td className="px-3 py-1">{buyer.status}</td>
              <td className="px-3 py-1">{buyer.tags?.join(", ") ?? "-"}</td>
              <td className="px-3 py-1">{buyer.notes ?? "-"}</td>
              {!fromInput && (
                <td className="px-3 py-1">
                  {buyer.updatedAt &&
                  !isNaN(new Date(buyer.updatedAt).getTime())
                    ? new Date(buyer.updatedAt).toISOString().slice(0, 10)
                    : "-"}
                </td>
              )}
            </TableClientRow>
          ))}
        </tbody>
      </table>
    </div>
  );
}
