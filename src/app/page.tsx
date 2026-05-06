import { CATEGORIES, ROOMS, STATUS_OPTIONS } from "@/lib/constants";
import { listItems } from "@/db/queries";
import { FilterBar } from "@/components/filter-bar";
import { ItemCard } from "@/components/item-card";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const items = await listItems();
  const room = typeof params.room === "string" ? params.room : undefined;
  const category = typeof params.category === "string" ? params.category : undefined;
  const status = typeof params.status === "string" ? params.status : undefined;

  const filtered = items.filter((item) => {
    if (room && item.room !== room) return false;
    if (category && item.category !== category) return false;
    if (status && item.status !== status) return false;
    return true;
  });

  return (
    <main className="min-h-screen bg-white px-3 py-3 text-black sm:px-5 sm:py-5">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 bg-white px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <header className="grid gap-6 border-b border-zinc-200 pb-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div className="max-w-4xl space-y-4 text-sm leading-6 text-black sm:text-[15px]">
            <p>
              Hi! I&apos;m moving in two days, and am doing a flash sale on <em>everything</em>.
            </p>
            <p>
              I&apos;m thinking this will be convenient (moving furniture/visiting is easy from the
              same complex), and useful especially for people who have just moved in, or are simply
              looking to pickup easy living items.
            </p>
            <p>
              There are a ton of more living items that are not listed but you can claim when
              coming by. I&apos;m mostly looking to give things a home, because anything not claimed
              will be donated or thrown away.
            </p>
            <p>Open door, just come by and have a look, no hassle! I will leave you to yourself.</p>
            <div className="space-y-1 pt-2">
              <p>Apt 3081</p>
              <p>(571) 294 - 9632</p>
              <p>Daniel</p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-zinc-500 lg:text-right">
            <p>{items.length} total listings</p>
            <p>Venmo / Zelle / Cash</p>
          </div>
        </header>

        <FilterBar
          rooms={[...ROOMS]}
          categories={[...CATEGORIES]}
          statuses={[...STATUS_OPTIONS]}
        />

        <section className="pb-10">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </section>
      </div>
    </main>
  );
}
