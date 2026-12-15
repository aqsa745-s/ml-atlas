import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:text-fg">Home</Link></li>
        {trail.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight size={13} aria-hidden="true" />
            {c.href ? <Link href={c.href} className="hover:text-fg">{c.label}</Link> : <span aria-current="page" className="text-fg">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
