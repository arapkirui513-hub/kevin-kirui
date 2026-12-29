/**
 * Certificates shown on /about. PDFs are served from public/certificates/.
 * The internship evaluation is kept out of public/ entirely; it is shared
 * privately on request.
 */

export type Certificate = {
  key: string;
  id?: string;
  title: string;
  issuer: string;
  issued: string;
  href?: string;
};

export const certificates: readonly Certificate[] = [
  {
    key: "FR-D11-6E49A-BC453",
    id: "FR-D11-6E49A-BC453",
    title: "Backend AI Engineering",
    issuer: "FlyRank AI Internship",
    issued: "2026-09-20",
    href: "/certificates/flyrank-backend-ai-engineering-certificate.pdf",
  },
  {
    key: "FR-D11-7057A-6B466",
    id: "FR-D11-7057A-6B466",
    title: "AI Fluency",
    issuer: "FlyRank AI Internship",
    issued: "2026-09-21",
    href: "/certificates/flyrank-ai-fluency-certificate.pdf",
  },
  {
    key: "anthropic-ai-fluency-foundations",
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic Academy",
    issued: "2026-07",
  },
];

/** FlyRank's verify page; first_name opens the verified record directly. */
export function verifyUrl(id: string): string {
  return `https://internship.flyrank.ai/verify/${encodeURIComponent(id)}?first_name=Kevin`;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/**
 * "2026-09-20" -> "20 Sep 2026"; "2026-07" -> "Jul 2026".
 * Formatted by hand: Intl's en-GB short month gives "Sept" on some ICU
 * versions, and parsing a Date risks time-zone shifts.
 */
export function formatIssued(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  const [year, month, day] = parts;
  if (parts.length === 2 || !day) {
    return `${MONTHS[month - 1]} ${year}`;
  }
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
