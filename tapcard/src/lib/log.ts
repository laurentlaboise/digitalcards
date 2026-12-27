export function logEvent(
  event: string,
  details: Record<string, string | number | boolean | null | undefined> = {},
): void {
  console.log(
    JSON.stringify({
      ts: new Date().toISOString(),
      event,
      ...details,
    }),
  );
}
