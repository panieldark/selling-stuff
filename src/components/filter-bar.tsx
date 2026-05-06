"use client";

import { useRouter, useSearchParams } from "next/navigation";

type FilterGroupProps = {
  label: string;
  name: string;
  options: string[];
};

function FilterGroup({ label, name, options }: FilterGroupProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get(name) ?? "all";

  function updateFilter(value: string) {
    const next = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      next.delete(name);
    } else {
      next.set(name, value);
    }

    router.push(`/?${next.toString()}`, { scroll: false });
  }

  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[10px] tracking-[0.18em] text-zinc-400">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {["all", ...options].map((option) => {
          const selected = active === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => updateFilter(option)}
              className={[
                "rounded-md border px-2 py-1 text-[8px] capitalize tracking-[0.1em] transition",
                selected
                  ? "border-black bg-black text-white"
                  : "border-zinc-200 bg-white text-zinc-500 hover:border-black hover:text-black",
              ].join(" ")}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FilterBar({
  rooms,
  categories,
  statuses,
}: {
  rooms: string[];
  categories: string[];
  statuses: string[];
}) {
  return (
    <div className="grid gap-6 border-b border-zinc-200 pb-6 md:grid-cols-3">
      <FilterGroup label="Room" name="room" options={rooms} />
      <FilterGroup label="Category" name="category" options={categories} />
      <FilterGroup label="Status" name="status" options={statuses} />
    </div>
  );
}
