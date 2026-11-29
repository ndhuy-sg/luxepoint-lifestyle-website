import type { Metadata } from "next";
import Image from "next/image";
import CopyEmailButton from "@/components/CopyEmailButton";
import Icon, { type IconName } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import NextSteps from "@/components/NextSteps";
import PageHero from "@/components/PageHero";
import { Eyebrow, IconBadge, Stripes } from "@/components/ui";
import { team } from "@/content/team";
import { ORG_ID, pageMetadata } from "@/lib/seo";
import { absoluteUrl, contact, mailto } from "@/lib/site";

const PATH = "/team";

export const metadata: Metadata = pageMetadata({
  title: "Our Team & Contact",
  description:
    "Meet the LuxePoint Lifestyle leadership team — experts in customer experience, business development and loyalty marketing — and contact us at info@luxepoint.vn.",
  path: PATH,
});

const topics: { title: string; text: string; subject: string; icon: IconName; tone: "navy" | "amber" | "ocean" | "sky" }[] = [
  {
    title: "Airport Privileges & Services",
    text: "Gold & Diamond packages, lounges, fast track",
    subject: "Enquiry: Airport Privileges & Services",
    icon: "plane",
    tone: "navy",
  },
  {
    title: "Loyalty Points Redemption",
    text: "Miles, SkyPoints, upgrades and partner rewards",
    subject: "Enquiry: Loyalty Points Redemption",
    icon: "star",
    tone: "amber",
  },
  {
    title: "Integrated solution",
    text: "Airport privileges and loyalty, together",
    subject: "Enquiry: Integrated Airport & Loyalty Solution",
    icon: "network",
    tone: "ocean",
  },
  {
    title: "Partnership & other",
    text: "Anything else — we're happy to help",
    subject: "Partnership enquiry",
    icon: "chat",
    tone: "sky",
  },
];

const GENERAL_SUBJECT = "Enquiry from the LuxePoint website";

export default function TeamPage() {
  const peopleJsonLd = team.map((m) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: m.name.replace(/^Ms\.\s*/, ""),
    alternateName: m.asciiName,
    jobTitle: m.jobTitle,
    description: m.focus,
    image: absoluteUrl(m.photo),
    worksFor: { "@id": ORG_ID },
  }));

  return (
    <>
      <JsonLd data={peopleJsonLd} />
      <PageHero
        crumb="Team & Contact"
        path={PATH}
        title={
          <>
            The people behind <span className="text-amber">every touchpoint</span>.
          </>
        }
        lead="Experts in customer experience, business development and loyalty marketing — ready to design your next customer journey."
      />

      {/* Team */}
      <section className="sec" aria-labelledby="team-title">
        <div className="wrap stack">
          <div className="sec-head">
            <Eyebrow>Our team</Eyebrow>
            <h2 id="team-title" className="h2">
              Leadership with real-world depth
            </h2>
          </div>
          <div className="grid grid--3 team">
            {team.map((m) => (
              <article key={m.name} className="member">
                <div className="member__photo">
                  <Image
                    src={m.photo}
                    alt={`Portrait of ${m.name}, ${m.jobTitle} at LuxePoint Lifestyle`}
                    width={402}
                    height={572}
                    sizes="(max-width: 960px) 90vw, 360px"
                  />
                  <span className="member__role">{m.jobTitle}</span>
                </div>
                <div>
                  <h3 className="member__name">{m.name}</h3>
                  <p className="member__focus">{m.focus}</p>
                </div>
                <ul className="member__list">
                  {m.highlights.map((h) => (
                    <li key={h.title}>
                      <strong>{h.title}:</strong> {h.text}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="sec sec--mist sec--tight" aria-labelledby="next-title">
        <div className="wrap stack" style={{ gap: 32 }}>
          <div className="sec-head sec-head--center">
            <Eyebrow>Next steps</Eyebrow>
            <h2 id="next-title" className="h2 h2--sm">
              From first call to launch in three steps
            </h2>
          </div>
          <NextSteps />
        </div>
      </section>

      {/* Contact — email only */}
      <section id="contact" className="sec" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact">
            <div className="contact__main">
              <Stripes
                items={[
                  { right: "-40px", bottom: "-40px", width: 100, height: 320, color: "ocean" },
                  { right: "80px", bottom: "-40px", width: 30, height: 200, color: "amber" },
                ]}
              />
              <div className="contact__intro">
                <Eyebrow light>Contact</Eyebrow>
                <h2 id="contact-title" className="h2 h2--sm on-dark">
                  Let&apos;s talk travel concierge.
                </h2>
                <p>One email is all it takes. Tell us about your customers and goals — our team will take it from there.</p>
              </div>
              <div className="contact__email-block">
                <span className="contact__label">Email us at</span>
                <a href={mailto(GENERAL_SUBJECT)} className="contact__email">
                  {contact.email}
                </a>
                <div className="btn-row">
                  <a href={mailto(GENERAL_SUBJECT)} className="btn btn--amber">
                    <Icon name="mail" size={20} />
                    Send us an email
                  </a>
                  <CopyEmailButton />
                </div>
                <span className="contact__reply">
                  <Icon name="clock" size={18} />
                  We reply within 1–2 business days.
                </span>
              </div>
            </div>

            <div className="contact__topics">
              <div className="contact__topics-head">
                <h3 className="h3">What would you like to discuss?</h3>
                <p className="p" style={{ fontSize: 15 }}>
                  Pick a topic — your email app opens with the subject and a short outline, ready to send.
                </p>
              </div>
              <ul className="topics">
                {topics.map((t) => (
                  <li key={t.title}>
                    <a href={mailto(t.subject, true)} className="topic">
                      <IconBadge name={t.icon} tone={t.tone} size="sm" />
                      <span className="topic__text">
                        <strong>{t.title}</strong>
                        <span>{t.text}</span>
                      </span>
                      <Icon name="arrow" size={20} strokeWidth={2.2} className="topic__arrow" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="contact__tip">
                <Icon name="info" size={18} />
                Helpful to include: your company, customer base and timeline.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
