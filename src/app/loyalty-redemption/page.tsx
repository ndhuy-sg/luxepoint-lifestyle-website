import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { Eyebrow, IconBadge, Stripes } from "@/components/ui";
import { redemptionOptions, skyPointBenefits, skyPointTiers } from "@/content/loyalty";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/loyalty-redemption";
const DESCRIPTION =
  "Redeem miles and loyalty points for flights, upgrades, ancillary and airport services. SkyPoint: fixed points per flight and points that never expire.";

export const metadata: Metadata = pageMetadata({
  title: "Loyalty Points Redemption & SkyPoint",
  description: DESCRIPTION,
  path: PATH,
  keywords: ["loyalty points redemption", "SkyPoint", "SkyJoy", "Vietjet frequent flyer", "redeem miles for flights"],
});

export default function LoyaltyPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Loyalty Points Redemption",
          description: DESCRIPTION,
          path: PATH,
          offers: redemptionOptions.map((o) => o.title),
        })}
      />
      <PageHero
        crumb="Loyalty Points Redemption"
        path={PATH}
        title={
          <>
            Turn loyalty points into <span className="text-amber">real journeys</span>.
          </>
        }
        lead="Unlocking the value of loyalty points across frequent flyer programs and partner ecosystems."
      />

      {/* Options */}
      <section className="sec" aria-labelledby="options-title">
        <div className="wrap stack">
          <div className="sec-head">
            <Eyebrow>Redemption options</Eyebrow>
            <h2 id="options-title" className="h2">
              Six ways to make every point count
            </h2>
          </div>
          <ul className="grid grid--3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {redemptionOptions.map((o) => (
              <li key={o.title} className="card redeem-card">
                <IconBadge name={o.icon} tone={o.tone} />
                <h3 className="h3">{o.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SkyJoy / SkyPoint */}
      <section className="sec sec--mist" aria-labelledby="skypoint-title">
        <div className="wrap stack">
          <div className="sec-head sec-head--center">
            <Eyebrow>Partner spotlight</Eyebrow>
            <h2 id="skypoint-title" className="h2">
              SkyPoint Redemption
            </h2>
          </div>
          <div className="split split--stretch">
            <div className="skyjoy-col">
              <div className="bubble bubble--white">
                <span className="pill pill--sky">SKYJOY</span>
                <h3 className="h3">
                  Vietjet&apos;s frequent flyer program, developed and operated by GalaxyJoy Joint Stock Company
                </h3>
                <p className="p" style={{ fontStyle: "italic" }}>
                  Inspired by becoming Vietnam&apos;s leading lifestyle-based airline loyalty platform and a
                  multi-dimensional loyalty ecosystem connecting members with brands and partners worldwide.
                </p>
              </div>
              <div className="bubble bubble--navy">
                <Stripes items={[{ right: "-20px", top: "-20px", width: 60, height: 220, color: "ocean" }]} />
                <p>
                  <strong>SkyPoint</strong> is the loyalty currency of SkyJoy, allowing members to redeem points for
                  flights, travel benefits, vouchers and exclusive rewards.
                </p>
              </div>
            </div>
            <ul className="benefits">
              {skyPointBenefits.map((b) => (
                <li key={b.title}>
                  <IconBadge name={b.icon} tone={b.tone} size="sm" />
                  <div>
                    <strong>{b.title}</strong>
                    <p>{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fixed points */}
      <section className="sec" aria-labelledby="tiers-title">
        <div className="wrap stack">
          <div className="sec-head sec-head--row">
            <div>
              <Eyebrow>Fixed SkyPoints for flight tickets</Eyebrow>
              <h2 id="tiers-title" className="h2">
                Know exactly what your flight costs in points
              </h2>
            </div>
            <p className="p">A fixed number of SkyPoints per ticket, based on flight duration.</p>
          </div>
          <div className="tiers">
            <span className="tiers__track" aria-hidden="true" />
            <ol className="tiers__list">
              {skyPointTiers.map((t) => (
                <li key={t.points} className="tiers__item">
                  <div className="tiers__pin">
                    <span>
                      <strong>{t.points}</strong>SkyPoints
                    </span>
                  </div>
                  <span className="tiers__dot" aria-hidden="true" />
                  <h3 className="tiers__dur">{t.duration}</h3>
                  <ul className="tiers__routes" aria-label={`Example routes, ${t.duration}`}>
                    {t.routes.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <CtaBanner
            tone="amber"
            title="Make your loyalty programme more rewarding"
            text="We'll help you connect points to the experiences your customers love."
          />
        </div>
      </section>
    </>
  );
}
