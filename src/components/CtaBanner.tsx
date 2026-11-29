import Link from "next/link";
import { CONTACT_HREF } from "@/lib/site";

type Props = {
  title: string;
  text: string;
  tone?: "navy" | "amber";
  cta?: string;
};

/** Full-width call-to-action band leading to the contact section. */
export default function CtaBanner({ title, text, tone = "navy", cta = "Talk to us" }: Props) {
  return (
    <div className={`cta-band cta-band--${tone}`}>
      <div className="cta-band__text">
        <h2 className="cta-band__title">{title}</h2>
        <p>{text}</p>
      </div>
      <Link href={CONTACT_HREF} className={`btn ${tone === "navy" ? "btn--amber" : "btn--navy"}`}>
        {cta}
      </Link>
    </div>
  );
}
