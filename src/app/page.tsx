import { listItems } from "@/db/queries";
import { ItemCard } from "@/components/item-card";
import { WalkthroughVideo } from "@/components/walkthrough-video";

const walkthroughVideos = [
  {
    src: "https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOU971XbCpHSP9X05m2YgKRkflBwQ4O6xWFyJNG",
    title: "Walkthrough 1",
  },
  {
    src: "https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUj5U2dZKHv9pQ1iPr4NGecbKMLJnxR5wWkl3T",
    title: "Walkthrough 2",
  },
] as const;

export default async function Home() {
  const items = await listItems();

  return (
    <main className="min-h-screen bg-white px-3 py-3 text-black sm:px-5 sm:py-5">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 bg-white px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <header className="grid gap-6 border-b border-zinc-200 pb-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div className="max-w-4xl space-y-4 text-sm leading-6 text-black sm:text-[15px]">
            <p>
              Hi! I&apos;m moving in two days, and am doing a flash sale on <em>everything</em>.
            </p>
            <p>
              ALSO selling my 2011 BMW 328i, come check it out free of hassle!{" "}
              <a
                href="https://www.facebook.com/marketplace/item/2027996161467565"
                className="underline decoration-zinc-400 underline-offset-2"
              >
                Facebook Marketplace
              </a>
              . There are quite a few inquiries (42 people from marketplace), but will prioritize
              neighbor residents as its more trustworthy + convenient to check out + I am on a time
              crunch!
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
            <p>
              If there is no price mentioned, it&apos;s probably a smaller item and I didn&apos;t
              have time to add. Just ask in person, I will give a good deal!
            </p>
            <p>Open door, just come by and have a look, no hassle! I will leave you to yourself.</p>
            <div className="space-y-1">
              <p>Times to come by:</p>
              <p>Wednesday, May 6 (Today): 3pm-9pm</p>
              <p>
                Thursday, May 7: 8am-9pm (will likely update these times early Thursday morning)
              </p>
              <p>
                If these don&apos;t work for you, you can text me to coordinate a time to drop by.
              </p>
              <p>
                Note: Items displayed here do not guarantee they are still available. First come
                first serve!
              </p>
            </div>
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

        <section className="pb-10">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}

          <div className="space-y-5 border-b border-zinc-200 py-6">
            <div className="max-w-3xl space-y-3 text-sm leading-6 text-black sm:text-[15px]">
              <p>
                For convenience, this is everything in the place, that you can either claim or buy
                (yes even toilet paper, dryer sheets, glass tupperware, golf balls, protein
                powder, size 9.5-10.5 shoes, <em>everything</em>)
              </p>
              <p>
                I also have great starter golf clubs to come check out, 2016 Callaway Apex irons,
                60deg-5 iron and 2018 epic speed driver. Will sell for super cheap, for the love
                of the game!
              </p>
              <p>My place is a tornado (some of it from moving, some of it by default), don&apos;t judge me too hard!</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {walkthroughVideos.map((video) => (
                <WalkthroughVideo key={video.src} src={video.src} title={video.title} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
