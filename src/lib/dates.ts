const format = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

/** Indian time, whatever the server's own time zone is. */
export function orderDate(date: Date): string {
  return format.format(date);
}
