import List from "@/components/Buyers/List";

export default async function Buyers() {
  const resp = await fetch("http://localhost:3000/api/buyers");
  const buyers = await resp.json();
  return (
    <div className="p-8">
      <div>
        <List data={buyers} />
      </div>
    </div>
  );
}
