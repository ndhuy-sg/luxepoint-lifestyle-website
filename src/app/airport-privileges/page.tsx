import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { Check, CheckList, Eyebrow, IconBadge, Stripes } from "@/components/ui";
import {
  airportPrivileges,
  airportServices,
  flightPrivilegeColumns,
  lounges,
  resortPrivileges,
} from "@/content/airport";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/airport-privileges";
const DESCRIPTION =
  "Gold & Diamond packages: business lounge access, fast track and priority check-in, boarding and baggage with Vietjet, plus resort perks in Danang and Cam Ranh.";

export const metadata: Metadata = pageMetadata({
  title: "Airport Privileges & Services",
  description: DESCRIPTION,
  path: PATH,
  keywords: ["airport lounge access Vietnam", "fast track", "priority check-in Vietjet", "business lounge", "Diamond package"],
});

export default function AirportPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Airport Privileges & Services",
          description: DESCRIPTION,
          path: PATH,
          offers: [...airportServices.map((s) => s.title), "Gold Package", "Diamond Package"],
        })}
      />
      <PageHero
        crumb="Airport Privileges & Services"
        path={PATH}
        title={
          <>
            Airport Privileges <span className="text-amber">&amp;</span> Services
          </>
        }
        lead="Exclusive services and privileges to enhance the airport experience via the Gold & Diamond package."
      >
        <div className="btn-row">
          <a href="#packages" className="pill pill--amber pill--link">
            Gold Package
          </a>
          <a href="#packages" className="pill pill--ghost pill--link">
            Diamond Package
          </a>
        </div>
      </PageHero>

      {/* Services */}
      <section className="sec" aria-labelledby="services-title">
        <div className="wrap stack">
          <div className="sec-head">
            <Eyebrow>Services</Eyebrow>
            <h2 id="services-title" className="h2">
              Everything travellers need, from curb to gate.
            </h2>
          </div>
          <ul className="grid grid--4" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {airportServices.map((s) => (
              <li key={s.title} className="card svc-card">
                <IconBadge name={s.icon} tone={s.tone} />
                <h3 className="h3">{s.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="sec sec--mist" aria-labelledby="packages-title">
        <div className="wrap stack">
          <div className="sec-head sec-head--center">
            <Eyebrow>Gold &amp; Diamond Package</Eyebrow>
            <h2 id="packages-title" className="h2">
              Privileges in the air and at the resort
            </h2>
          </div>

          <div className="grid grid--2">
            <article className="card card--flat">
              <div className="priv-head">
                <span className="ico ico--lg">
                  <Icon name="plane" size={32} />
                </span>
                <div>
                  <h3 className="h3">Airport Privileges</h3>
                  <p>Available at all domestic and international airports when flying with Vietjet</p>
                </div>
              </div>
              <CheckList className="list--bold" items={airportPrivileges} />
            </article>
            <article className="card card--flat">
              <div className="priv-head">
                <span className="ico ico--lg">
                  <Icon name="hotel" size={32} />
                </span>
                <div>
                  <h3 className="h3">Resort Privileges</h3>
                  <p>At Furama Resort &amp; Villas Danang and Ana Mandara Cam Ranh</p>
                </div>
              </div>
              <CheckList className="list--bold" items={resortPrivileges} />
            </article>
          </div>

          <div className="grid grid--2">
            <article className="card tier tier--gold">
              <span className="pill pill--sky">GOLD</span>
              <h3 className="h3">Gold Package</h3>
              <ul className="list list--bold">
                <li>
                  <Check />
                  <span>Airport privileges with Vietjet</span>
                </li>
                <li>
                  <Check />
                  <span>Resort privileges</span>
                </li>
                <li className="tier__muted">
                  <span className="chk chk--muted">
                    <Icon name="minus" size={14} strokeWidth={3} />
                  </span>
                  <span>
                    Business lounge access <span className="sr-only">(not included)</span>
                  </span>
                </li>
              </ul>
            </article>
            <article className="card tier tier--diamond">
              <Stripes
                items={[
                  { right: "-30px", top: "-30px", width: 80, height: 300, color: "ocean" },
                  { right: "70px", top: "-30px", width: 24, height: 200, color: "amber" },
                ]}
              />
              <span className="pill pill--amber">DIAMOND · EXCLUSIVE</span>
              <h3 className="h3">Diamond Package</h3>
              <ul className="list list--bold">
                <li>
                  <Check />
                  <span>Everything in Gold</span>
                </li>
                <li>
                  <Check />
                  <span>
                    Business Lounge Access
                    <span className="tier__note">Enjoy business lounge access when flying domestically within Vietnam.</span>
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <p className="note">
            <Icon name="calendar" size={20} />
            Flexible validity period depending on the respective program.
          </p>
        </div>
      </section>

      {/* Lounge network */}
      <section className="sec" aria-labelledby="lounges-title">
        <div className="wrap stack">
          <div className="sec-head sec-head--row">
            <div>
              <Eyebrow>Lounge network</Eyebrow>
              <h2 id="lounges-title" className="h2">
                Where your privileges apply
              </h2>
            </div>
            <p className="p">
              Business lounges of the Diamond package for domestic flights, plus priority privileges for domestic &amp;
              international flights.
            </p>
          </div>

          <div className="tbl-wrap" role="region" aria-labelledby="lounges-title" tabIndex={0}>
            <table className="tbl">
              <caption className="sr-only">
                Business lounges and priority privileges by airport
              </caption>
              <thead>
                <tr>
                  <th scope="col">Airport</th>
                  <th scope="col">Business lounges (Diamond · domestic)</th>
                  {flightPrivilegeColumns.map((c) => (
                    <th key={c} scope="col" className="c">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lounges.map((row) => (
                  <tr key={row.airport}>
                    <th scope="row">
                      {row.airport}
                      {row.code && <span className="code">{row.code}</span>}
                    </th>
                    <td>
                      {row.lounges}
                      {row.hours && <span className="muted"> ({row.hours})</span>}
                    </td>
                    {flightPrivilegeColumns.map((c) => (
                      <td key={c} className="c">
                        <Check />
                        <span className="chk__label">{c}</span>
                        <span className="sr-only">Included</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <CtaBanner
            title="Bring these privileges to your customers"
            text="Let's tailor a Gold or Diamond package for your programme."
          />
        </div>
      </section>
    </>
  );
}
