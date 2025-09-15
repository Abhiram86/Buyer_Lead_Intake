'use client';

import { useUser } from "@/context/userContext";
import BuyerForm, { BuyerFields } from "@/components/Buyers/BuyerForm";
import { useRouter } from "next/navigation";
import { useBuyer } from "@/context/buyerContext";

export default function NewBuyerPage() {
  const { user } = useUser();
  const router = useRouter();
  const { addBuyer } = useBuyer();

  const onSubmit = async (data: BuyerFields) => {
    if (!user) {
      alert("You must be logged in to create a new buyer");
      return;
    }
    const response = await fetch("/api/buyers/new", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      const data = await response.json();
      addBuyer(data.buyer);
      alert(data.message);
      router.push("/buyers");
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg border border-neutral-200">
        <h1 className="text-2xl font-bold mb-6">Create New Buyer</h1>
        <BuyerForm
          onSubmit={onSubmit}
          buttonText="Create Buyer"
          defaultValues={{
            status: "New",
            source: "Website",
            purpose: "Buy",
            timeline: "Exploring",
            city: "Chandigarh",
            propertyType: "Apartment",
            bhk: "3",
            budgetMax: 200000,
            budgetMin: 1000,
            email: "",
            fullName: "",
            tags: [],
            notes: "",
            ownerId: user.id,
            phone: "",
          }}
        />
      </div>
    </div>
  );
}
