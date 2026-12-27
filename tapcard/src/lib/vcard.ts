export type VCardData = {
  fullName: string;
  jobTitle?: string | null;
  company?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  address?: string | null;
  cardUrl?: string | null;
};

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function generateVCardString(data: VCardData): string {
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${escapeVCard(data.fullName)}`];
  if (data.jobTitle) lines.push(`TITLE:${escapeVCard(data.jobTitle)}`);
  if (data.company) lines.push(`ORG:${escapeVCard(data.company)}`);
  if (data.phone) lines.push(`TEL;TYPE=CELL:${escapeVCard(data.phone)}`);
  if (data.email) lines.push(`EMAIL:${escapeVCard(data.email)}`);
  if (data.website) lines.push(`URL:${escapeVCard(data.website)}`);
  if (data.cardUrl) lines.push(`URL:${escapeVCard(data.cardUrl)}`);
  if (data.address) lines.push(`ADR;TYPE=WORK:;;${escapeVCard(data.address)}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

export function vcardFilename(fullName: string): string {
  const slug = fullName
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
  return `${slug || "contact"}.vcf`;
}
