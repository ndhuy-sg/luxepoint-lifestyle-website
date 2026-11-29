"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_HREF, mainNav, site } from "@/lib/site";
import Icon from "./Icon";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link href="/" className="hdr__logo" aria-label={`${site.name} – Home`} onClick={close}>
          <Image
            src={site.logo}
            alt={site.name}
            width={292}
            height={170}
            preload
            sizes="96px"
            className="hdr__logo-img"
          />
        </Link>

        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} strokeWidth={2.2} />
        </button>

        <nav id="main-nav" className={`nav${open ? " nav--open" : ""}`} aria-label="Main">
          {mainNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={close}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href={CONTACT_HREF} className="nav__cta" onClick={close}>
            Get in touch
          </Link>
        </nav>

        <Link href={CONTACT_HREF} className="btn btn--amber btn--sm hdr__cta">
          Get in touch
        </Link>
      </div>
    </header>
  );
}
