// src/components/Buyers/TableSimple.tsx
"use client";

import { ArrowUpRight, Pen, Trash2 } from "lucide-react";
import type { Buyer } from "./Buyer.type";
import { useUser } from "@/context/userContext";
import Link from "next/link";
import { useState } from "react";

export default function TableSimple({ buyers }: { buyers: Buyer[] }) {
  const [buyersData, setBuyersData] = useState(buyers);
  const { user } = useUser();
  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100 sticky top-0 text-left">
          <tr className="text-sm font-medium">
            <th className="px-3 py-1">Action</th>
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
            <th className="px-3 py-1">Updated</th>
          </tr>
        </thead>
        <tbody>
          {buyersData.map((buyer) => (
            <tr
              key={buyer.id}
              className={`border-t text-sm ${
                buyer.ownerId === user?.id ? "bg-teal-100" : "hover:bg-gray-50"
              }`}
            >
              <td className="px-3 py-1 items-center mt-3 flex flex-row gap-1 ">
                {buyer.ownerId === user?.id ? (
                  <>
                    <Pen size={16} className="cursor-pointer" color="green" />
                    <Trash2 size={16} className="cursor-pointer" color="red" />
                  </>
                ) : (
                  <Link href={`/buyers/${buyer.id}`}>
                    <ArrowUpRight size={16} className="cursor-pointer" />
                  </Link>
                )}
              </td>
              <td className="px-3 py-1">{buyer.fullName}</td>
              <td className="px-3 py-1">{buyer.email ?? "-"}</td>
              <td className="px-3 py-1">{buyer.phone}</td>
              <td className="px-3 py-1">{buyer.city}</td>
              <td className="px-3 py-1">{buyer.propertyType}</td>
              <td className="px-3 py-1">{buyer.bhk ?? "-"}</td>
              <td className="px-3 py-1">{buyer.purpose}</td>
              <td className="px-3 py-1">
                {buyer.budgetMin ?? "-"} – {buyer.budgetMax ?? "-"}
              </td>
              <td className="px-3 py-1">{buyer.timeline ?? "-"}</td>
              <td className="px-3 py-1">{buyer.source ?? "-"}</td>
              <td className="px-3 py-1">{buyer.status}</td>
              <td className="px-3 py-1">{buyer.tags?.join(", ") ?? "-"}</td>
              <td className="px-3 py-1">
                {new Date(buyer.updatedAt).toISOString().slice(0, 10)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
