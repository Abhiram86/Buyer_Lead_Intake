export default function Stat({
  title,
  icon,
  val,
  desc,
}: {
  title: string;
  icon: React.ReactNode;
  val: string;
  desc?: string;
}) {
  return (
    <div className="w-60 p-6 rounded-lg space-y-4 shadow-lg shadow-neutral-100">
      <div className="flex items-center justify-between">
        <p className="font-medium">{title}</p>
        {icon}
      </div>
      <div className="-space-y-1">
        <p className="text-xl font-bold">{val}</p>
        <p className="text-sm text-neutral-400">{desc}</p>
      </div>
    </div>
  );
}
