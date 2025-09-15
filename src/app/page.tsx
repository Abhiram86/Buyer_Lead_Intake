import ActionButtons from "@/components/ActionButtons";
import RecentList from "@/components/RecentActivity/RecentList";
import Stats from "@/components/Stats/Stats";

export default async function Home() {
  const res = await fetch("http://localhost:3000/api/recent");
  const data = await res.json();
  return (
    <div className="p-4 space-y-2 max-w-6xl mx-auto">
      <Stats data={data.stats} />
      <div className="flex gap-2 justify-center">
        <RecentList data={data.history} />
        <ActionButtons />
      </div>
    </div>
  );
}
