"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT } from "@/constants/contact";

function GlobeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20A14.5 14.5 0 0 0 12 2" />
      <path d="M2 12h20" />
    </svg>
  );
}

export function PhoneIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Navbar() {
  const { t, locale, toggle } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  // Count in-site navigations so the back arrow never sends a visitor who
  // landed directly on an inner page (from Instagram, Google…) off the site.
  const navCount = useRef(-1);
  useEffect(() => {
    navCount.current += 1;
  }, [pathname]);

  const goBack = () => {
    if (navCount.current > 0) router.back();
    else router.push("/");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
    document.body.style.overflow = "";
  }, []);

  const toggleMenu = () => {
    const next = !mobileOpen;
    setMobileOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen, closeMenu]);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav" role="banner">
      <div className="container nav__inner">
        {/* Mobile: back arrow on inner pages / logo on home. Desktop: always logo. */}
        {!isHome ? (
          <>
            <button
              onClick={goBack}
              aria-label={locale === "en" ? "Go back" : "Volver"}
              className="nav__back-btn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
            </button>
            <Link href="/" className="nav__logo nav__logo--desktop" aria-label={CONTACT.name}>
              Lumiere
            </Link>
          </>
        ) : (
          <Link href="/" className="nav__logo" aria-label={CONTACT.name}>
            Lumiere
          </Link>
        )}

        <nav aria-label="Main navigation">
          <ul className={`nav__links${mobileOpen ? " open" : ""}`} id="nav-links" role="list">
            <li><Link href="/" onClick={closeMenu}>{t.nav.home}</Link></li>
            <li><Link href="/services" onClick={closeMenu}>{t.nav.services}</Link></li>
            <li><Link href="/#nosotras" onClick={closeMenu}>{t.nav.about}</Link></li>
            <li><Link href="/#contacto" onClick={closeMenu}>{t.nav.contact}</Link></li>
            <li>
              <Link href="/services" className="nav__cta" onClick={closeMenu}>
                {t.nav.book}
              </Link>
            </li>

            {/* Contact block — mobile menu only */}
            <li className="nav__menu-contact">
              <a href={CONTACT.telHref} className="nav__menu-phone" onClick={closeMenu}>
                <PhoneIcon size={16} />
                {CONTACT.phoneDisplay}
              </a>
              <address className="nav__menu-address">
                <span className="nav__menu-label">{t.nav.menuVisit}</span>
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                  {CONTACT.addressLine1}
                  <br />
                  {CONTACT.addressLine2}
                </a>
              </address>
            </li>
          </ul>
        </nav>

        {mobileOpen && <div className="nav__backdrop" onClick={closeMenu} aria-hidden="true" />}

        <div className="nav__actions">
          {/* Click-to-call: number on wide screens, icon on tablet/mobile */}
          <a
            href={CONTACT.telHref}
            className="nav__phone"
            aria-label={`${t.nav.callAria}: ${CONTACT.phoneDisplay}`}
          >
            <PhoneIcon size={16} />
            <span className="nav__phone-number">{CONTACT.phoneDisplay}</span>
          </a>

          {/* Language toggle */}
          <button
            onClick={toggle}
            className="nav__lang"
            aria-label={locale === "en" ? "Switch to Spanish" : "Cambiar a inglés"}
            title={locale === "en" ? "Switch to Spanish" : "Cambiar a inglés"}
          >
            <GlobeIcon />
            {locale === "en" ? "ES" : "EN"}
          </button>

          {/* Hamburger */}
          <button
            className="nav__toggle"
            id="nav-toggle"
            aria-controls="nav-links"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
          >
            <span style={mobileOpen ? { transform: "translateY(6.5px) rotate(45deg)" } : undefined} />
            <span style={mobileOpen ? { opacity: 0 } : undefined} />
            <span style={mobileOpen ? { transform: "translateY(-6.5px) rotate(-45deg)" } : undefined} />
          </button>
        </div>
      </div>
    </header>
  );
}
