"use client";

import { useUser } from "@/context/userContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Buyer } from "./Buyers/Buyer.type";
import BuyerForm, { BuyerFields, buyerSchema } from "./Buyers/BuyerForm";

export default function ClientForm({ id, data }: { id: string; data: Buyer }) {
  const { user } = useUser();
  const router = useRouter();
  const [buyer, setBuyer] = useState<Buyer | null>(data);

  const onSubmit = async (data: BuyerFields) => {
    const validated = buyerSchema.safeParse(data);
    if (!validated.success) {
      alert(validated.error.issues.map((issue) => issue.message).join(", "));
      return;
    }
    const response = await fetch(`/api/buyers/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      alert("Buyer updated successfully!");
      router.push("/buyers");
    } else {
      alert("Failed to update buyer.");
    }
  };

  if (!buyer) {
    return <div>Buyer not found.</div>;
  }

  const isOwner = user?.id === buyer.ownerId;
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg border border-neutral-200">
      <h1 className="text-2xl font-bold mb-6">
        {isOwner ? "Edit Buyer" : "View Buyer"}
      </h1>
      <BuyerForm
        // @ts-ignore
        defaultValues={buyer}
        onSubmit={onSubmit}
        isViewMode={!isOwner}
        buttonText="Save Changes"
      />
    </div>
  );
}
