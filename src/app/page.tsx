import ActionButtons from "@/components/ActionButtons";
import RecentList from "@/components/RecentActivity/RecentList";
import Stats from "@/components/Stats/Stats";

export default async function Home() {
  const res = await fetch("http://localhost:3000/api/recent");
  const data = await res.json();
  return (
    <div className="p-4 space-y-2 max-w-6xl mx-auto">
      <Stats data={data} />
      <div className="flex gap-2 justify-center">
        <RecentList data={temp} />
        <ActionButtons />
      </div>
    </div>
  );
}

const temp = [
  {
    id: "1",
    buyerName: "John Doe",
    desc: "This is a description of the buyer",
    updatedAt: "2023-01-01",
    updatedBy: "John Doe",
  },
  {
    id: "2",
    buyerName: "John Doe",
    desc: "This is a description of the buyer",
    updatedAt: "2023-01-01",
    updatedBy: "John Doe",
  },
  {
    id: "3",
    buyerName: "John Doe",
    desc: "This is a description of the buyer",
    updatedAt: "2023-01-01",
    updatedBy: "John Doe",
  },
  {
    id: "4",
    buyerName: "John Doe",
    desc: "This is a description of the buyer",
    updatedAt: "2023-01-01",
    updatedBy: "John Doe",
  },
];
