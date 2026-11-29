import { serializeJsonLd } from "@/lib/seo";

type Props = { data: Record<string, unknown> | Record<string, unknown>[] };

/** Renders structured data for search engines. */
export default function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
