"use client";

import { useRouter } from "next/navigation";
import Button from "./Button";
import { Buyer } from "./Buyers/Buyer.type";

export default function ModalButton({
  data,
}: {
  data: Omit<Buyer, "id" | "updatedAt">[];
}) {
  const navigate = useRouter();
  const handleUpload = async () => {
    const res = await fetch("/api/buyers/new", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const data = await res.json();
      alert(data.message);
      navigate.push("/buyers");
    }
  };
  return <Button onClick={handleUpload}>Upload {data.length}</Button>;
}
