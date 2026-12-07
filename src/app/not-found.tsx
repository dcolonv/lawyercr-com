import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Page";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export function NotFoundContent() {
  return (
    <Container className="py-16">
      <h1>That page is not here</h1>
      <p className="mt-5 max-w-text text-[1.3125rem] leading-[1.5]">
        The address may be mistyped, or the page may have moved. These are the places most
        people are looking for:
      </p>
      <ul className="mt-6 max-w-text list-disc space-y-2 pl-6">
        <li>
          <Link href="/lawyers">The directory of law firms in Costa Rica</Link>
        </li>
        <li>
          <Link href="/verify-a-lawyer">How to verify a lawyer&rsquo;s license</Link>
        </li>
        <li>
          <Link href="/notary-fee-calculator">The notary fee calculator</Link>
        </li>
        <li>
          <Link href="/guides">All guides</Link>
        </li>
      </ul>
    </Container>
  );
}

export default function NotFound() {
  return <NotFoundContent />;
}
