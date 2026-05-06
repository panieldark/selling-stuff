import Link from "next/link";
import { notFound } from "next/navigation";

import { StatusBadge } from "@/components/status-badge";
import { getInquiryByToken, getItemBySlug } from "@/db/queries";

export default async function InquiryStatusPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const inquiry = await getInquiryByToken(token);

  if (!inquiry) {
    notFound();
  }

  const item = await getItemBySlug(inquiry.itemSlug);

  return (
    <main className="min-h-screen bg-white px-4 py-10 text-black sm:px-6">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-zinc-200 pb-6">
          <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">Inquiry status</p>
          <h1 className="text-3xl font-medium tracking-[-0.04em] text-black">
            {item?.title ?? "Listing"}
          </h1>
          <StatusBadge status={inquiry.status} />
        </div>

        <div className="grid gap-4 border-b border-zinc-200 pb-6 text-sm">
          <MetaRow label="Name" value={inquiry.buyerName} />
          <MetaRow label="Contact" value={`${inquiry.contactType}: ${inquiry.contactValue}`} />
          <MetaRow label="Sent" value={new Date(inquiry.createdAt).toLocaleString()} />
          {inquiry.note ? <MetaRow label="Note" value={inquiry.note} /> : null}
        </div>

        <p className="max-w-xl text-sm leading-6 text-zinc-600">
          Keep this page bookmarked. Status updates appear here after the seller reviews the inquiry.
        </p>

        {item ? (
          <Link
            href="/"
            className="inline-flex h-11 items-center border border-black px-5 text-[11px] uppercase tracking-[0.28em] text-black"
          >
            Back to list
          </Link>
        ) : null}
      </div>
    </main>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3">
      <dt className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">{label}</dt>
      <dd className="text-black">{value}</dd>
    </div>
  );
}
