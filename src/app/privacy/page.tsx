import Link from "next/link";
import { Mail, TextPage } from "@/components/TextPage";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/privacy";
const title = "Privacy";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "What LawyerCR collects and what it does not: no accounts, no forms, no advertising today, and visit counts that use no cookies.",
  path,
});

export default function PrivacyPage() {
  const { adsenseClient, wiseAffiliateUrl, safetywingReferenceId } = siteConfig.monetization;
  const adsOn = Boolean(adsenseClient);
  const affiliateOn = Boolean(wiseAffiliateUrl || safetywingReferenceId);

  return (
    <TextPage
      path={path}
      crumb="Privacy"
      title={title}
      updated={TRUST_PAGES_UPDATED}
      lead="This site has no accounts, no forms and no newsletter. It counts visits without cookies. This page describes what the site does today, and it will be changed before anything else is added."
    >
      <h2>What we do not collect</h2>
      <ul>
        <li>There is nothing to sign up for, so we hold no names, passwords or profiles.</li>
        <li>
          There are no forms to send. The directory’s name search and filters and the fee
          calculator run in your browser, on data already in the page. What you choose or type
          there is not sent to us.
        </li>
        <li>
          The search, the filters and the calculator keep their state in the page address, so
          that you can bookmark or share a result. That part of the address is removed before a
          visit is counted (see below), so we do not see the firm name you searched for or the
          property value you entered. If you reload or share such an address, it reaches the host
          as part of the page request, like any address (see Hosting).
        </li>
      </ul>

      <h2>AI assistants</h2>
      <p>
        The site has an address that AI assistants can connect to and search the directory through
        (<Link href="/agents">how it works</Link>). If you connect yours, it sends this site the
        search it decides to run: a legal matter, a region, a language, a firm&rsquo;s name, or a
        property value for the fee calculation. It does not send your conversation.
      </p>
      <p>
        The site answers and keeps none of it. There is no account and no cookie, and we do not
        record what was asked. The request does pass through the host like any other (see
        Hosting), and depending on the assistant it arrives from that company&rsquo;s servers or
        from your own computer. What you type to the assistant, and what it does with the answer,
        is governed by the company that runs it.
      </p>

      <h2>Counting visits</h2>
      <p>
        The site uses Vercel Web Analytics to see which pages are read and where visitors arrive
        from. It does not use cookies to do this. A visitor is recognized by a hash made from the
        incoming request, which is discarded after 24 hours, and the counts are not tied to a
        person or an IP address. For each page view it records the page address without its query
        string, the referring site, the approximate location (country, region and city), and the
        browser, operating system and type of device. Vercel describes this in its{" "}
        <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener">
          privacy and compliance notes for Web Analytics
        </a>
        .
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Vercel. Like any web host, Vercel processes the technical data
        needed to deliver a page, including your IP address, and may keep it in server logs. The
        typefaces are served from this site, so loading a page makes no request to a font
        provider.
      </p>

      <h2>Email</h2>
      <p>
        If you write to <Mail />, we receive your email address and whatever you put in the
        message. We use it to answer you and to make the correction you asked for. We do not add
        you to a list and we do not share it. Please do not send documents or details of a legal
        matter.
      </p>

      <h2>Links to other sites</h2>
      <p>
        Listings link to law firms&rsquo; own websites, and guides link to official sources. A
        listing&rsquo;s Contact button opens your phone, your email program, WhatsApp or the
        firm&rsquo;s contact page. What you say or send there goes to the firm, not to us, and
        those sites and apps have their own privacy practices.
      </p>
      {affiliateOn ? (
        <p>
          Some links to commercial services are affiliate links. They carry an identifier that
          tells the company you came from {siteConfig.name}, and that company may set its own
          cookies when you arrive. They are marked on the page where they appear.{" "}
          <Link href="/disclosure">How this site earns money</Link>.
        </p>
      ) : (
        <p>
          A few guides link to commercial services. Today those are plain links with no tracking
          identifier. If the site joins a company&rsquo;s affiliate program, its links will carry
          an identifier that tells the company you came from {siteConfig.name}, and this page will
          say so. <Link href="/disclosure">How this site earns money</Link>.
        </p>
      )}

      <h2>Advertising</h2>
      {adsOn ? (
        <p>
          The site shows advertising from Google AdSense. Google and its partners use cookies and
          similar technologies to show and measure ads. Visitors in the European Economic Area,
          the United Kingdom and Switzerland are asked for consent before personalized ads are
          shown. You can read how Google uses data at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </p>
      ) : (
        <p>
          The site shows no advertising today and sets no advertising cookies. If ads are added,
          this page will be updated first, and visitors in the European Economic Area, the United
          Kingdom and Switzerland will be asked for consent before any personalized ad is shown.
        </p>
      )}

      <h2>Information about law firms</h2>
      <p>
        The directory holds business information that firms publish on their own websites: name,
        office towns, areas of practice, languages and web address. It does not list individual
        lawyers. A firm can have its entry corrected or removed at any time:{" "}
        <Link href="/how-we-work">how listings work</Link>.
      </p>

      <h2>Your requests</h2>
      <p>
        If you have written to us and want your message deleted, or you have any question about
        this page, write to <Mail subject="Privacy" />.
      </p>
      <p>
        This page is a plain description of what the site does. It is not legal advice, and it has
        not been reviewed by a lawyer.
      </p>
    </TextPage>
  );
}
