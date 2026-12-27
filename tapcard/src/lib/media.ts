export function mediaUrl(key: string | null | undefined): string | null {
  return key ? `/media/${key}` : null;
}
