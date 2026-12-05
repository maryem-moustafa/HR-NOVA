import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function PublicShell({ children }) {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash, pathname]);

  const careersActive = pathname === "/careers" || pathname.startsWith("/jobs/");

  return (
    <div className="pub">
      <header className="pub-header">
        <Link to="/" className="pub-brand">
          <img className="pub-mark" src="/logo-n.png" alt="" />
          HR Nova
        </Link>
        <nav className="pub-nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/careers" className={careersActive ? "active" : undefined}>
            Careers
          </NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link to="/login" className="pub-btn pub-account">
          Create Account
        </Link>
      </header>
      <main>{children}</main>
    </div>
  );
}

export function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9 4.5h6A1.5 1.5 0 0 1 16.5 6v1.2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.2a2 2 0 0 1 2-2h2.5V6A1.5 1.5 0 0 1 9 4.5Zm0 2.7h6V6H9v1.2Z"
      />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.5a7 7 0 0 0-7 7c0 5.1 6.1 11.3 6.4 11.6a.9.9 0 0 0 1.2 0C12.9 20.8 19 14.6 19 9.5a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
      />
    </svg>
  );
}

export function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 20.5V5.8A1.8 1.8 0 0 1 5.8 4h7.4A1.8 1.8 0 0 1 15 5.8V9h3.2A1.8 1.8 0 0 1 20 10.8v9.7h-6.2v-4.2H10.2v4.2H4Zm3.2-11h2.2v2.1H7.2V9.5Zm0 3.6h2.2v2.1H7.2v-2.1Zm4.4-3.6h2.2v2.1h-2.2V9.5Zm0 3.6h2.2v2.1h-2.2v-2.1Z"
      />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm.9 4.6v5.1l3.4 2a.9.9 0 1 1-.9 1.6l-4-2.3a.9.9 0 0 1-.5-.8V7.1a.9.9 0 1 1 1.8 0Z"
      />
    </svg>
  );
}

export function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m9 6 6 6-6 6"
      />
    </svg>
  );
}
