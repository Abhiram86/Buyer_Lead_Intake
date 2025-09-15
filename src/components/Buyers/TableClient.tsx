"use client";

import { useUser } from "@/context/userContext";
import { Buyer } from "./Buyer.type";
import { ArrowUpRight, Pen, Trash2 } from "lucide-react";
import Link from "next/link";
import { useBuyer } from "@/context/buyerContext";
import { useRouter } from "next/navigation";

export default function TableClientRow({
  fromInput = false,
  buyer,
  index,
  children,
}: {
  fromInput?: boolean;
  buyer: Buyer;
  index: number;
  children: React.ReactNode;
}) {
  if (!buyer) return null;
  const { user } = useUser();
  const { setBuyers } = useBuyer();
  const navigate = useRouter();
  const handleDelete = async () => {
    const response = await fetch(`/api/buyers/${buyer.id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      setBuyers((prev) => prev.filter((b) => b.id !== buyer.id));
      navigate.refresh();
    }
  };
  return (
    <tr
      key={buyer.id ?? index}
      className={`border-t text-sm ${
        buyer.ownerId === user?.id && !fromInput
          ? "border-emerald-500"
          : "hover:bg-gray-50"
      }`}
    >
      {!fromInput && (
        <td className="px-3 py-1 mt-3 items-center flex flex-row gap-1 ">
          {buyer.ownerId === user?.id ? (
            <>
              <Link href={`/buyers/${buyer.id}`}>
                <Pen size={16} className="cursor-pointer" color="green" />
              </Link>
              <Trash2
                onClick={handleDelete}
                size={16}
                className="cursor-pointer"
                color="red"
              />
            </>
          ) : (
            <Link href={`/buyers/${buyer.id}`}>
              <ArrowUpRight size={16} className="cursor-pointer" />
            </Link>
          )}
        </td>
      )}
      {children}
    </tr>
  );
}
