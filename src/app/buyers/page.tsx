import List from "@/components/Buyers/List";

export default async function Buyers({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search } = await searchParams;
  const res = await fetch(
    `http://localhost:3000/api/buyers?search=${search || ""}`,
    {
      next: { tags: [`buyers`] },
    }
  );
  let buyers = [];
  if (!res.ok) {
    console.error("Failed to fetch buyers");
    buyers = [];
  } else {
    buyers = await res.json();
  }
  return (
    <div className="p-2">
      <div className="p-2 max-h-[calc(100vh-7rem)] overflow-y-scroll">
        <List buyers={buyers} />
      </div>
    </div>
  );
}
