import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";
import { heroStripes, Stripes } from "./ui";

type Props = {
  /** Breadcrumb label for the current page. */
  crumb: string;
  path: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
};

/** Navy page header for inner pages, with breadcrumb navigation and its structured data. */
export default function PageHero({ crumb, path, title, lead, children }: Props) {
  return (
    <section className="phero">
      <JsonLd data={breadcrumbJsonLd([{ name: crumb, path }])} />
      <Stripes items={heroStripes} />
      <div className="wrap phero__in">
        <nav aria-label="Breadcrumb">
          <ol className="crumb">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1 className="h1 phero__title">{title}</h1>
        <p className="lead phero__lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}
