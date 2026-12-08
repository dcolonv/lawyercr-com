import Link from "next/link";
import { Mail, TextPage } from "@/components/TextPage";
import { firms } from "@/data/firms";
import { sources } from "@/data/sources";
import { isSponsored } from "@/lib/directory";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/disclosure";
const title = "How this site earns money";

export const metadata = pageMetadata({
  title,
  description:
    "Which ways of earning money are active on LawyerCR today, which are planned, how paid placement is labeled, and what is never for sale.",
  path,
});

function Status({ on }: { on: boolean }) {
  return (
    <span className="label ml-2 whitespace-nowrap rounded-[3px] border border-rule px-2 py-0.5">
      {on ? "Active" : "Not active"}
    </span>
  );
}

export default function DisclosurePage() {
  const { adsenseClient, wiseAffiliateUrl, safetywingReferenceId } = siteConfig.monetization;
  const sponsoredCount = firms.filter(isSponsored).length;
  const adsOn = Boolean(adsenseClient);
  const wiseOn = Boolean(wiseAffiliateUrl);
  const safetywingOn = Boolean(safetywingReferenceId);
  const anythingOn = sponsoredCount > 0 || adsOn || wiseOn || safetywingOn;

  return (
    <TextPage
      path={path}
      crumb="How this site earns money"
      title={title}
      updated={TRUST_PAGES_UPDATED}
      lead={
        anythingOn
          ? "Listing is free for every firm. The site earns money in the ways marked Active below, and each one is labeled where it appears."
          : "Today the site earns nothing: no firm has paid to appear, there are no ads, and no link pays a commission. It is built to earn in three ways, described here so that you know what to look for when they are switched on."
      }
    >
      <h2>
        Sponsored listings <Status on={sponsoredCount > 0} />
      </h2>
      <p>
        A law firm that already meets <Link href="/how-we-work">the listing rule</Link> can pay a
        flat fee to be shown first in the lists it matches on this website. A sponsored entry
        carries a Sponsored stamp, its link to the firm is marked as paid for search engines, and
        it holds the same facts as every other entry: no extra praise, no rating. In the answers
        the site gives to <Link href="/agents">AI assistants</Link>, a sponsor keeps its
        alphabetical place and is marked as one.{" "}
        {sponsoredCount > 0
          ? `${sponsoredCount} of ${firms.length} listings are sponsored today.`
          : "No listing is sponsored today."}{" "}
        <Link href="/advertise">What a sponsored listing is</Link>.
      </p>

      <h2>
        Advertising <Status on={adsOn} />
      </h2>
      <p>
        {adsOn
          ? "The site shows ads from Google AdSense, in marked positions on guides and below the directory and the calculator. Google chooses the ads. Advertisers have no say in what we write."
          : "The site shows no ads today. If it does, they will come from an advertising network, appear in positions marked Advertisement on guides and below the directory and the calculator, and never sit between a question and its answer. Advertisers will have no say in what we write."}
      </p>

      <h2>
        Affiliate links <Status on={wiseOn || safetywingOn} />
      </h2>
      <p>
        Two guides mention commercial services that a reader of that guide may need: a money
        transfer service in the guide to buying property, and a travel medical insurer in the
        guide to residency. We have not tested them and say so where they appear.
      </p>
      <ul>
        <li>
          Wise:{" "}
          {wiseOn
            ? "the site is a member of its affiliate program and may earn a commission if you sign up through our link, at no extra cost to you."
            : "a plain link today. The site is not a member of its affiliate program."}
        </li>
        <li>
          SafetyWing:{" "}
          {safetywingOn
            ? "the site is a member of its referral program and may earn a commission if you buy through our link, at no extra cost to you."
            : "a plain link today. The site is not a member of its referral program."}
        </li>
      </ul>
      <p>
        Pages with such links carry a notice above the text, and the links are marked as
        commercial for search engines.
      </p>

      <h2>What is never for sale</h2>
      <ul>
        <li>
          <strong>A place in the directory.</strong> Inclusion is free and follows the listing
          rule.
        </li>
        <li>
          <strong>Position without a label.</strong> Anything paid is marked Sponsored or
          Advertisement.
        </li>
        <li>
          <strong>Your details.</strong> We have none to sell, and we do not forward enquiries to
          firms.
        </li>
        <li>
          <strong>A share of legal fees or a payment per client.</strong> The fee schedule forbids
          a lawyer to share fees with non-lawyers (
          <a href={sources.feeDecreePdf} target="_blank" rel="noopener">
            Decreto 41457-JP
          </a>
          , article 4), and the bar&rsquo;s{" "}
          <a href={sources.ethicsCode} target="_blank" rel="noopener">
            code of duties
          </a>{" "}
          forbids getting clients through paid intermediaries (article 29).
        </li>
        <li>
          <strong>What the guides say.</strong> No firm or advertiser reviews or approves them.
        </li>
      </ul>

      <p>
        Questions about any of this: <Mail subject="Disclosure" />.
      </p>
    </TextPage>
  );
}
