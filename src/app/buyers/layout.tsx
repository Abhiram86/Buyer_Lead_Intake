import { BuyerProvider } from "@/context/buyerContext";

async function getBuyers() {
  const resp = await fetch("http://localhost:3000/api/buyers", {
    next: { tags: ["buyers"] },
  });
  if (!resp.ok) {
    console.error("Failed to fetch buyers");
    return [];
  }
  return resp.json();
}

export default async function BuyersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialBuyers = await getBuyers();
  return (
    <BuyerProvider initialBuyers={initialBuyers}>{children}</BuyerProvider>
  );
}
