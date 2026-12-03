import { notFound } from "next/navigation";

// Example pages exist only in development. Every route under src/app/examples calls this
// first, so a production build answers those URLs with 404.
export function devOnly() {
  if (process.env.NODE_ENV === "production") notFound();
}
