import ClientForm from "@/components/ClientForm";

export default async function BuyerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resp = await fetch(`http://localhost:3000/api/buyers/${id}`);
  const buyer = await resp.json();
  return (
    <div className="p-4">
      <ClientForm data={buyer} id={id} />
    </div>
  );
}
