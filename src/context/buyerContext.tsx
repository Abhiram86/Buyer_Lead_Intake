"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Buyer } from "@/components/Buyers/Buyer.type";

export interface BuyerContextType {
  buyers: Buyer[];
  setBuyers: React.Dispatch<React.SetStateAction<Buyer[]>>;
  addBuyer: (buyer: Buyer) => void;
  updateBuyer: (buyer: Buyer) => void;
}

export const BuyerContext = createContext<BuyerContextType | undefined>(
  undefined
);

export function BuyerProvider({
  initialBuyers = [],
  children,
}: {
  initialBuyers: Buyer[];
  children: ReactNode;
}) {
  const [buyers, setBuyers] = useState<Buyer[]>(initialBuyers);

  const addBuyer = (buyer: Buyer) => {
    setBuyers((prev) => [...prev, buyer]);
  };

  const updateBuyer = (updatedBuyer: Buyer) => {
    setBuyers((prev) =>
      prev.map((buyer) => (buyer.id === updatedBuyer.id ? updatedBuyer : buyer))
    );
  };

  return (
    <BuyerContext.Provider value={{ buyers, setBuyers, addBuyer, updateBuyer }}>
      {children}
    </BuyerContext.Provider>
  );
}

export const useBuyer = () => {
  const context = useContext(BuyerContext);
  if (context === undefined) {
    throw new Error("useBuyer must be used within a BuyerProvider");
  }
  return context;
};
