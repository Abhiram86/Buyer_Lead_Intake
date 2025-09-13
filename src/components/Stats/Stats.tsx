import { Users, Plus, TrendingUp, TrendingDown } from "lucide-react";
import Stat from "./Stat";

export default function Stats() {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <Stat
        title="Total buyers"
        desc="Total no of buyers"
        icon={<Users size={16} />}
        val="10"
      />
      <Stat
        title="Buyers added by me"
        desc="Your contributions"
        icon={<Plus size={16} />}
        val="3"
      />
      <Stat
        title="Converted"
        desc="successful conversions"
        icon={<TrendingUp size={16} color="green" />}
        val="2"
      />
      <Stat
        title="Dropped"
        desc="lost opportunities"
        icon={<TrendingDown size={16} color="red" />}
        val="1"
      />
    </div>
  );
}
