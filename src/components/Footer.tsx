import Image from "next/image";
import Link from "next/link";
import { contact, footerNav, site } from "@/lib/site";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__grid">
          <div className="ftr__brand">
            <Link href="/" className="logo-chip" aria-label={`${site.name} – Home`}>
              <Image src={site.logo} alt={site.name} width={292} height={170} sizes="84px" className="logo-chip__img" />
            </Link>
            <p>
              {site.tagline} — engaging customers at every touchpoint with integrated airport privileges and loyalty
              rewards.
            </p>
          </div>

          <nav aria-label="Footer" className="ftr__col">
            <h2 className="ftr__title">Explore</h2>
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <address className="ftr__col">
            <h2 className="ftr__title">Contact</h2>
            <a href={`mailto:${contact.email}`} className="ftr__line">
              <Icon name="mail" size={18} />
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="ftr__line">
              <Icon name="phone" size={18} />
              {contact.phoneDisplay}
            </a>
            <span className="ftr__line">
              <Icon name="pin" size={18} />
              {contact.address.display}
            </span>
          </address>
        </div>

        <div className="ftr__bottom">
          <span>© {site.copyrightYear} {site.name}. All rights reserved.</span>
          <span>Hanoi, Vietnam</span>
        </div>
      </div>
    </footer>
  );
}
