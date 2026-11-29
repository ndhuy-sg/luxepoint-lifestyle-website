import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import NextSteps from "@/components/NextSteps";
import { CheckList, Eyebrow, IconBadge, Stripes } from "@/components/ui";
import { airportServices } from "@/content/airport";
import { goals, whyUs } from "@/content/company";
import { redemptionOptions } from "@/content/loyalty";
import { CONTACT_HREF, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} – Airport Privileges & Loyalty Rewards` },
  description:
    "Travel concierge solution combining airport privileges – lounges, fast track, priority services – with loyalty points redemption for flights and rewards.",
  alternates: { canonical: "/" },
};

const stats = [
  { value: "2", label: "core service pillars" },
  { value: "6+", label: "airports with partner business lounges" },
  { value: "500+", label: "brands in the redemption ecosystem" },
  { value: "∞", label: "SkyPoints never expire", srValue: "Unlimited" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <span className="hero__panel" aria-hidden="true" />
        <Stripes
          items={[
            { top: "-20px", right: "6%", width: 40, height: 140, color: "sky" },
            { top: "-20px", right: "calc(6% + 56px)", width: 18, height: 90, color: "amber" },
          ]}
        />
        <div className="wrap split hero__in">
          <div className="hero__copy">
            <Eyebrow>{site.tagline}</Eyebrow>
            <h1 id="hero-title" className="h1 hero__title">
              Engaging customers at <span className="text-ocean">every touchpoint</span>.
            </h1>
            <p className="lead hero__lead">
              LuxePoint Lifestyle is a comprehensive customer service solution that brings exclusive airport privileges
              and loyalty points redemption together — one seamless journey from check-in to reward.
            </p>
            <div className="btn-row">
              <Link href="/airport-privileges" className="btn btn--amber">
                Explore our services <Icon name="arrow" size={20} strokeWidth={2.2} />
              </Link>
              <Link href="/team" className="btn btn--outline">
                Meet our team
              </Link>
            </div>
          </div>

          <div className="hero-vis" aria-hidden="true">
            <span className="hero-vis__bg" />
            <div className="dcard">
              <Stripes
                items={[
                  { right: "-30px", top: "-20px", width: 120, height: 320, color: "sky", opacity: 0.35 },
                  { right: "70px", top: "-20px", width: 40, height: 320, color: "amber", opacity: 0.85 },
                ]}
              />
              <div>
                <div className="dcard__label">DIAMOND PACKAGE</div>
                <div className="dcard__name">LuxePoint Lifestyle</div>
              </div>
              <div className="dcard__chips">
                <span>Business Lounge</span>
                <span>Priority check-in</span>
                <span>Resort perks</span>
              </div>
            </div>
            <div className="float float--tr">
              <IconBadge name="plane" tone="amber" size="sm" />
              <span>
                <strong>Priority check-in</strong>
                <small>Vietjet · all airports</small>
              </span>
            </div>
            <div className="float float--bl">
              <IconBadge name="gift" tone="sky" size="sm" />
              <span>
                <strong>2,500 SkyPoints</strong>
                <small>HCMC → Da Lat</small>
              </span>
            </div>
            <div className="float float--br">
              <IconBadge name="clock" tone="navy" size="sm" />
              <span>
                <strong>Late check-out 2:00 PM</strong>
                <small>Furama Resort Danang</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Key figures */}
      <section className="stats" aria-label="Key figures">
        <dl className="wrap grid grid--4 stats__grid">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.label}</dt>
              <dd>
                {s.srValue ? (
                  <>
                    <span aria-hidden="true">{s.value}</span>
                    <span className="sr-only">{s.srValue}</span>
                  </>
                ) : (
                  s.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Two pillars */}
      <section className="sec" aria-labelledby="pillars-title">
        <div className="wrap stack">
          <div className="sec-head sec-head--row">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 id="pillars-title" className="h2">
                One solution. Two powerful pillars.
              </h2>
            </div>
            <p className="p">
              A comprehensive customer service solution, built to turn every trip into a moment your customers remember.
            </p>
          </div>

          <div className="grid grid--2">
            <article className="card card--navy pillar pillar--navy">
              <Stripes items={[{ right: "-40px", top: "-40px", width: 90, height: 260, color: "ocean" }]} />
              <IconBadge name="plane" tone="amber" />
              <h3 className="h3 pillar__title">Airport Privileges &amp; Services</h3>
              <p className="pillar__tagline">
                Exclusive services and privileges to enhance the airport experience via Gold &amp; Diamond package.
              </p>
              <CheckList items={airportServices.map((s) => s.title)} />
              <Link href="/airport-privileges" className="text-link pillar__link">
                Explore airport privileges <Icon name="arrow" size={18} strokeWidth={2.2} />
              </Link>
            </article>

            <article className="card card--sky pillar pillar--sky">
              <Stripes items={[{ right: "-40px", top: "-40px", width: 90, height: 260, color: "sky" }]} />
              <IconBadge name="star" tone="navy" />
              <h3 className="h3 pillar__title">Loyalty Points Redemption</h3>
              <p className="pillar__tagline">
                Unlocking the value of loyalty points across frequent flyer programs and partner ecosystems.
              </p>
              <CheckList tone="navy" items={redemptionOptions.map((o) => o.title)} />
              <Link href="/loyalty-redemption" className="text-link pillar__link">
                Explore loyalty redemption <Icon name="arrow" size={18} strokeWidth={2.2} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="sec sec--mist" aria-labelledby="why-title">
        <Stripes
          items={[
            { left: "-20px", top: "0", width: 60, height: 120, color: "sky" },
            { left: "60px", top: "0", width: 30, height: 80, color: "grey" },
          ]}
        />
        <div className="wrap stack">
          <div className="sec-head sec-head--center">
            <Eyebrow>Why us?</Eyebrow>
            <h2 id="why-title" className="h2" style={{ maxWidth: 760 }}>
              Integrated airport &amp; loyalty benefits — all in one place.
            </h2>
          </div>
          <div className="grid grid--4">
            {whyUs.map((item, i) => (
              <article key={item.title} className="card card--flat why-card">
                <div className="why-card__top">
                  <IconBadge name={item.icon} tone={item.tone} />
                  <span className="why-card__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="h3">{item.title}</h3>
                <p className="p">{item.short}</p>
              </article>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Link href="/about" className="btn btn--navy">
              Why choose LuxePoint
            </Link>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="sec sec--navy" aria-labelledby="goals-title">
        <Stripes
          items={[
            { right: "-60px", bottom: "-40px", width: 140, height: 360, color: "ocean" },
            { right: "110px", bottom: "-40px", width: 40, height: 240, color: "amber" },
          ]}
        />
        <div className="wrap stack" style={{ position: "relative" }}>
          <div className="sec-head">
            <Eyebrow light>Our goals</Eyebrow>
            <h2 id="goals-title" className="h2 on-dark">
              A more attractive customer service — measured by results.
            </h2>
          </div>
          <ol className="goals">
            {goals.map((goal, i) => (
              <li key={goal} className="goal">
                <span className="goal__num" aria-hidden="true">
                  {i + 1}
                </span>
                {goal}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="sec" aria-labelledby="cta-title">
        <div className="wrap">
          <div className="cta-box">
            <Stripes items={[{ right: "-30px", top: "-30px", width: 80, height: 400, color: "amber-soft" }]} />
            <div className="cta-box__copy">
              <h2 id="cta-title" className="h2 h2--sm">
                Ready to elevate your customer journey?
              </h2>
              <p>Three simple steps from first conversation to launch.</p>
              <Link href={CONTACT_HREF} className="btn btn--navy">
                Contact our team
              </Link>
            </div>
            <NextSteps variant="stack" />
          </div>
        </div>
      </section>
    </>
  );
}
