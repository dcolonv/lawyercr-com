import Link from "next/link";
import { siteConfig } from "@/site.config";

/** What a listing is and is not. Shown under every list of firms. */
export function ListingNotes() {
  return (
    <section aria-labelledby="listing-notes" className="max-w-text">
      <h2 id="listing-notes">How to read a listing</h2>
      <div className="prose mt-4">
        <p>
          Every fact in a listing was read on the firm&apos;s own website on the date in its stamp,
          and the pages we read are linked under &quot;Facts read at&quot;. We record what a firm
          says about itself: where its offices are, what work it lists, and which languages its
          website is in. We do not rate firms, and nobody at {siteConfig.name} has hired them.
        </p>
        <p>
          &quot;Also listed in&quot; appears when the firm&apos;s web address is in a list of
          lawyers published by an embassy. Embassies say plainly that their lists are not
          endorsements, and neither is this one. A firm pays nothing to be listed. If a firm pays
          to be shown first, its entry carries a Sponsored stamp.
        </p>
        <p>
          Before you hire anyone, <Link href="/verify-a-lawyer">check the lawyer&apos;s license</Link>{" "}
          with the bar association, which takes two minutes. If something here is wrong or out of
          date, or you represent a firm and want an entry changed or removed,{" "}
          <Link href="/contact">tell us</Link>. <Link href="/how-we-work">How we choose and check firms</Link>.
        </p>
      </div>
    </section>
  );
}
