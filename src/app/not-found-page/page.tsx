import { notFound } from "next/navigation";

/**
 * Does nothing but answer 404. next.config.ts rewrites unknown slugs under
 * /guides and /lawyers here, because a dynamic route would otherwise answer
 * 200 the first time an unknown slug is requested.
 */
export default function NotFoundPage() {
  notFound();
}
