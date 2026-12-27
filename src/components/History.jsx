import { ArrowUpDown } from "lucide-react";
import { getGreeting } from "../utils/greeting";
export default function History() {
  return (
    <div className="m-5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-black/85 rotate-2">
          {getGreeting()}, User
        </span>
        <p className="circle size-10 bg-hero-badge/30 font-semibold text-primary">
          Y
        </p>
      </div>
      <div className="mt-5">
        <h2 className="font-bold text-4xl">Savings history</h2>
        <p className="text-sm text-black/60 mt-2">
          12 days completed • ৳ 78 saved so far
        </p>
      </div>
      <div className="border p-3 mt-5 rounded bg-white shadow">
        <div className="flex justify-between items-center">
          <div>
            <p className="uppercase text-black/60 text-sm">Savings history</p>
            <p className="font-bold text-xl">Completed saving days</p>
          </div>
          <div>
            <button
              type="button"
              className="flex items-center gap-1 p-1.5 rounded-xl cursor-pointer text-sm font-bold bg-primary/10 text-primary"
            >
              <ArrowUpDown size={14} />
              Newest first
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
