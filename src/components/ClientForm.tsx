"use client";

import { useUser } from "@/context/userContext";
import { useRouter } from "next/navigation";
import BuyerForm, { BuyerFields, buyerSchema } from "./Buyers/BuyerForm";
import { useBuyer } from "@/context/buyerContext";
import { useState } from "react";

export default function ClientForm({ id }: { id: string }) {
  const { user } = useUser();
  const router = useRouter();
  const { buyers, updateBuyer } = useBuyer();
  const [loading, setLoading] = useState(false);
  const buyer = buyers.find((b) => b.id === id);

  const onSubmit = async (data: BuyerFields) => {
    try {
      setLoading(true);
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
        const updatedBuyerData = await response.json();
        updateBuyer(updatedBuyerData.buyer);
        alert("Buyer updated successfully!");
        router.push("/buyers");
      } else {
        alert("Failed to update buyer.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!buyer) {
    return <div>Buyer not found.</div>;
  }

  const isOwner = user?.id === buyer.ownerId;
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg border border-neutral-200">
      <h1 className="text-2xl font-bold mb-6">
        {isOwner ? "Edit/View Buyer" : "View Buyer"}
      </h1>
      <BuyerForm
        loading={loading}
        // @ts-ignore
        defaultValues={buyer}
        onSubmit={onSubmit}
        isViewMode={!isOwner}
        buttonText="Save Changes"
      />
    </div>
  );
}
