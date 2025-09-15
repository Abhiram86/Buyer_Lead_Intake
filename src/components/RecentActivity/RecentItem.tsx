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
      <div>
        <p className="text-black text-sm">changes: </p>
        <p className="text-neutral-400 text-sm">{desc}</p>
      </div>
      <p className="text-sm text-neutral-400">
        -by <span className="font-medium text-black">{updatedBy}</span> at{" "}
        {new Date(updatedAt).toDateString()}
      </p>
    </div>
  );
}
