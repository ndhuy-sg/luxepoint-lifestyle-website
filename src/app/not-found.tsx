import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="sec">
      <div className="wrap stack stack--md" style={{ alignItems: "flex-start", minHeight: "40vh" }}>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="h2">This page took a different flight.</h1>
        <p className="lead">The page you are looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn btn--amber">
          Back to home
        </Link>
      </div>
    </section>
  );
}
