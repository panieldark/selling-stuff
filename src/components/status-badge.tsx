import { cn, sentenceCase } from "@/lib/utils";
import type { InquiryStatus, ItemStatus } from "@/lib/types";

type BadgeStatus = ItemStatus | InquiryStatus;

const styles: Record<BadgeStatus, string> = {
  available: "bg-black text-white",
  reserved: "bg-zinc-200 text-black",
  sold: "bg-zinc-100 text-zinc-500",
  new: "bg-black text-white",
  "reply-soon": "bg-zinc-200 text-black",
  closed: "bg-zinc-100 text-zinc-500",
};

export function StatusBadge({
  status,
  className,
}: {
  status: BadgeStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.24em]",
        styles[status],
        className,
      )}
    >
      {sentenceCase(status.replace("-", " "))}
    </span>
  );
}
