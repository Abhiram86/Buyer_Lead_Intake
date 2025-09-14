"use client";

import { useUser } from "@/context/userContext";
import { Buyer } from "./Buyer.type";
import { ArrowUpRight, Pen, Trash2 } from "lucide-react";
import Link from "next/link";

export default function TableClientRow({
  buyer,
  index,
  children,
}: {
  buyer: Buyer;
  index: number;
  children: React.ReactNode;
}) {
  const { user } = useUser();
  return (
    <tr
      key={buyer.id ?? index}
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
      {children}
    </tr>
  );
}
