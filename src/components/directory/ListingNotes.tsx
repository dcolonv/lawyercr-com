import Link from "next/link";
import { siteConfig } from "@/site.config";

/** What a listing is and is not. Shown under every list of firms. */
export function ListingNotes() {
  return (
    <section aria-labelledby="listing-notes" className="max-w-text">
      <h2 id="listing-notes">How to read a listing</h2>
      <div className="prose mt-4">
        <p>
          Every fact in a listing was read on the firm&rsquo;s own website on the date under its
          name, and the pages we read are linked under &ldquo;Facts read at&rdquo;. We record what
          a firm says about itself: where its offices are, what work it lists, and which languages
          its website is in. We do not rate firms, and nobody at {siteConfig.name} has hired them.
        </p>
        <p>
          The Contact button holds the phone number, WhatsApp line, email address and contact page
          that the firm&rsquo;s website gives for its office, with the date we read them. They are
          the firm&rsquo;s own lines: a call or message goes straight to the firm, not through us,
          and we are paid nothing for it. Where a firm&rsquo;s site could not be read, or states a
          number two different ways, the button leaves that detail out.
        </p>
        <p>
          &ldquo;Also listed in&rdquo; appears when the firm&rsquo;s web address, or an email
          address at its own domain, is in a list of lawyers published by an embassy. Embassies
          say plainly that their lists are not endorsements, and neither is this one. A firm pays
          nothing to be listed. If a firm pays to be shown first, its entry carries a Sponsored
          stamp.
        </p>
        <p>
          Before you hire anyone, <Link href="/verify-a-lawyer">check the lawyer&rsquo;s license</Link>{" "}
          with the bar association, which takes two minutes. If something here is wrong or out of
          date, or you represent a firm and want an entry changed or removed,{" "}
          <Link href="/contact">tell us</Link>. <Link href="/how-we-work">How we choose and check firms</Link>.
        </p>
      </div>
    </section>
  );
}
