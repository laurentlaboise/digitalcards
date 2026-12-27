export function publicCardPath(slug: string): string {
  return `/card/${slug}`;
}

export function publicCardUrl(appUrl: string, slug: string): string {
  return `${appUrl.replace(/\/$/, "")}${publicCardPath(slug)}`;
}

export function qrPayloadForCard(appUrl: string, slug: string): string {
  return publicCardUrl(appUrl, slug);
}
