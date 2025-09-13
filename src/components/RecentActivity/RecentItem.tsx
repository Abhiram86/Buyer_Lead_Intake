export default function RecentItem({
  id,
  buyerName,
  desc,
  updatedAt,
  updatedBy,
}: {
  id: string;
  buyerName: string;
  desc: string;
  updatedAt: string;
  updatedBy: string;
}) {
  return (
    <div className="pb-2">
      <p className="font-medium">{buyerName}</p>
      <p className="text-neutral-400">{desc}</p>
      <p className="text-sm text-neutral-400">
        {updatedAt} by {updatedBy}
      </p>
    </div>
  );
}
