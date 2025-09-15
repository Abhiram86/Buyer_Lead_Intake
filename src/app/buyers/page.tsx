import List from "@/components/Buyers/List";

export default async function Buyers() {
  const res = await fetch("http://localhost:3000/api/buyers", {
    next: { tags: ["buyers"] },
  });
  const buyers = await res.json();
  return (
    <div className="p-2">
      <div className="p-2 max-h-[calc(100vh-7rem)] overflow-y-scroll">
        <List buyers={buyers} />
      </div>
    </div>
  );
}
