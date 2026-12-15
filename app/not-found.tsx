import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="font-mono text-sm text-cyan">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">That page is not in the atlas</h1>
      <p className="mt-3 text-muted">The link may be mistyped or the page may have moved. Press Ctrl + K to search every topic and lab.</p>
      <Button asChild className="mt-8"><Link href="/">Back to home</Link></Button>
    </div>
  );
}
