import RecentItem from "./RecentItem";

export default function RecentList({
  data,
}: {
  data: {
    id: string;
    buyerName: string;
    desc: string;
    updatedAt: string;
    updatedBy: string;
  }[];
}) {
  return (
    <div className="p-8 w-full pb-6 space-y-1 divide-y divide-neutral-200 max-w-96 shadow-lg shadow-neutral-200">
      <h1 className="text-lg font-semibold mb-4">Recent Activity</h1>
      {data.map((item) => (
        <RecentItem key={item.id} {...item} />
      ))}
    </div>
  );
}
