export function formatDate(
  date: string | Date,
  opts: { month?: "short" | "long"; day?: boolean; year?: boolean } = {
    month: "short",
    day: true,
    year: true,
  },
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: opts.month,
    day: opts.day ? "numeric" : undefined,
    year: opts.year ? "numeric" : undefined,
  });
}
