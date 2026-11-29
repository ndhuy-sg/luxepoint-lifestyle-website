import type { Metadata } from "next";
import Link from "next/link";
import NextSteps from "@/components/NextSteps";
import PageHero from "@/components/PageHero";
import { Eyebrow, IconBadge, Stripes } from "@/components/ui";
import { goals, whyUs } from "@/content/company";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_HREF } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us – Why Choose LuxePoint",
  description:
    "LuxePoint Lifestyle integrates premium airport experiences with loyalty value, a connected travel benefits ecosystem and flexible redemption options.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        path="/about"
        title={
          <>
            Your partner for a <span className="text-amber">comprehensive</span> customer service solution.
          </>
        }
        lead="LuxePoint Lifestyle connects exclusive airport privileges with loyalty points redemption — so brands can delight travellers at every touchpoint."
      />

      {/* Who we are */}
      <section className="sec" aria-labelledby="who-title">
        <div className="wrap split">
          <div className="stack stack--md">
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="who-title" className="h2">
              A Travel Concierge Solution built around your customers.
            </h2>
            <p className="lead">
              We combine two complementary service pillars into one integrated offer. Your customers enjoy a premium
              airport experience, and the loyalty points they earn turn into real, tangible travel value.
            </p>
          </div>
          <div className="stack stack--md">
            <Link href="/airport-privileges" className="card card--navy link-card">
              <IconBadge name="plane" tone="amber" />
              <span>
                <strong>Airport Privileges &amp; Services</strong>
                <span className="text">
                  Lounge access, fast track, airport concierge &amp; assistance, dining and shopping privileges — via
                  Gold &amp; Diamond packages.
                </span>
              </span>
            </Link>
            <Link href="/loyalty-redemption" className="card card--sky link-card">
              <IconBadge name="star" tone="navy" />
              <span>
                <strong>Loyalty Points Redemption</strong>
                <span className="text">
                  Miles and points redeemed for flight tickets, upgrades, ancillary and airport services, partner rewards
                  and lifestyle benefits.
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="sec sec--mist" aria-labelledby="why-title">
        <div className="wrap stack">
          <div className="sec-head sec-head--center">
            <Eyebrow>Why us?</Eyebrow>
            <h2 id="why-title" className="h2">
              Four reasons partners choose LuxePoint
            </h2>
          </div>
          <div className="why">
            {whyUs.map((item, i) => (
              <article key={item.title} className="why__q">
                <IconBadge name={item.icon} tone={i === 0 || i === 3 ? "navy" : "white"} />
                <h3 className="h3">{item.title}</h3>
                <p className="p">{item.long}</p>
              </article>
            ))}
            <p className="why__hub">Integrated Airport &amp; Loyalty Benefits</p>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="sec" aria-labelledby="goals-title">
        <div className="wrap split split--top">
          <div className="stack stack--md">
            <Eyebrow>Our goals</Eyebrow>
            <h2 id="goals-title" className="h2">
              More attractive customer service, with clear goals.
            </h2>
            <p className="lead">Every programme we design is measured against five outcomes that matter to your business.</p>
          </div>
          <ol className="goals-stack">
            {goals.map((goal, i) => (
              <li key={goal}>
                <span className="goals-stack__num" aria-hidden="true">
                  {i + 1}
                </span>
                {goal}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Next steps */}
      <section className="sec sec--navy" aria-labelledby="steps-title">
        <Stripes
          items={[
            { left: "-40px", top: "-20px", width: 100, height: 200, color: "ocean" },
            { left: "90px", top: "-20px", width: 36, height: 120, color: "amber" },
          ]}
        />
        <div className="wrap stack">
          <div className="sec-head sec-head--row">
            <div>
              <Eyebrow light>How we work</Eyebrow>
              <h2 id="steps-title" className="h2 on-dark">
                Next steps together
              </h2>
            </div>
            <Link href={CONTACT_HREF} className="btn btn--amber">
              Start the conversation
            </Link>
          </div>
          <NextSteps variant="card" />
        </div>
      </section>
    </>
  );
}
