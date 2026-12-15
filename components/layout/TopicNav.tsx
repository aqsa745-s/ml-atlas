import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TOPICS } from "@/lib/topics";

export default function TopicNav({ slug }: { slug: string }) {
  const i = TOPICS.findIndex((t) => t.slug === slug);
  const prev = TOPICS[i - 1], next = TOPICS[i + 1];
  return (
    <nav aria-label="Topic navigation" className="mt-16 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
      {prev ? (
        <Link href={`/topics/${prev.slug}`} className="glass rounded-xl p-4 hover:border-indigo/60">
          <span className="flex items-center gap-1 text-xs text-muted"><ArrowLeft size={13} /> Previous</span>
          <span className="mt-1 block font-medium">{prev.title}</span>
        </Link>
      ) : <span />}
      {next && (
        <Link href={`/topics/${next.slug}`} className="glass rounded-xl p-4 text-right hover:border-indigo/60">
          <span className="flex items-center justify-end gap-1 text-xs text-muted">Next <ArrowRight size={13} /></span>
          <span className="mt-1 block font-medium">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
