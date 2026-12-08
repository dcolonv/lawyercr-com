import { Fragment } from "react";
import type { Firm } from "@/data/firm-types";
import { isSponsored } from "@/lib/directory";
import { displayUrl, formatDate, formatPhone } from "@/lib/format";

type Channel = { kind: string; value: string; href: string; rel?: string };

/** The ways to reach a firm that its own site publishes, then its website. */
function channels(firm: Firm): Channel[] {
  const contact = firm.contact;
  // Paid placements are marked for search engines on every link out, as on the entry's website link.
  const out = isSponsored(firm) ? "sponsored nofollow noopener" : "noopener";
  const list: Channel[] = [];
  if (contact?.phone) {
    list.push({ kind: "Call", value: formatPhone(contact.phone), href: `tel:${contact.phone}` });
  }
  if (contact?.whatsapp) {
    list.push({
      kind: "WhatsApp",
      value: formatPhone(contact.whatsapp),
      href: `https://wa.me/${contact.whatsapp.slice(1)}`,
      rel: isSponsored(firm) ? out : "nofollow noopener",
    });
  }
  if (contact?.email) {
    list.push({ kind: "Email", value: contact.email, href: `mailto:${contact.email}` });
  }
  if (contact?.page) {
    list.push({ kind: "Contact page", value: displayUrl(contact.page), href: contact.page, rel: out });
  }
  list.push({ kind: "Website", value: displayUrl(firm.website), href: firm.website, rel: out });
  return list;
}

/** Lets a long address wrap after a slash or the at sign instead of in the middle of a word. */
function Breakable({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=[/@])/).map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <wbr /> : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}

/**
 * The Contact button on a listing and the menu it opens. The menu is a
 * popover, so it opens, closes on Escape or a tap outside, and reports its
 * state to assistive technology with no script: this renders on the server
 * for the static lists and inside the client-side filter alike. Where it is
 * drawn (a sheet on a phone, a menu under the button on a wide screen) is in
 * `globals.css` under `.contact-menu`.
 *
 * A firm with no recorded contact gets a plain link to its website instead.
 */
export function ContactMenu({ firm, scope }: { firm: Firm; scope: string }) {
  const list = channels(firm);
  if (!firm.contact) {
    const website = list[list.length - 1];
    return (
      <a href={website.href} target="_blank" rel={website.rel} className="btn btn-quiet">
        Website
      </a>
    );
  }

  // `scope` names the list this entry is in. Pages the visitor has left stay
  // in the document, hidden, so the same firm can be there more than once and
  // each copy's button has to find its own menu.
  const id = `contact-${scope}-${firm.id}`;
  const anchor = `--${id}`;
  // The menu is in the page once per firm, so its markup is kept bare: the
  // elements below are styled from `.contact-menu` in globals.css, not with classes.
  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        className="btn btn-quiet contact-button"
        style={{ anchorName: anchor } as React.CSSProperties}
      >
        Contact<span className="sr-only"> {firm.name}</span>
      </button>
      <div
        id={id}
        popover="auto"
        role="dialog"
        aria-labelledby={`${id}-title`}
        className="contact-menu"
        style={{ positionAnchor: anchor } as React.CSSProperties}
      >
        <p id={`${id}-title`}>Contact {firm.name}</p>
        <ul>
          {list.map((channel) => (
            <li key={channel.kind}>
              <a href={channel.href} target={channel.rel ? "_blank" : undefined} rel={channel.rel}>
                <b>{channel.kind}</b>
                <span>
                  <Breakable text={channel.value} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="label">As the firm publishes them, read {formatDate(firm.contact.read)}.</p>
        <button
          type="button"
          popoverTarget={id}
          popoverTargetAction="hide"
          className="btn btn-quiet contact-close"
        >
          Close
        </button>
      </div>
    </>
  );
}
