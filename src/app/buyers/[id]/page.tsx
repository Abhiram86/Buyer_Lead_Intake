import ClientForm from "@/components/ClientForm";

export default async function BuyerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="p-4">
      <ClientForm id={id} />
    </div>
  );
}
