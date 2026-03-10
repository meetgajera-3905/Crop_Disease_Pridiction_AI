"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar" style={{ padding: '20px 48px' }}>
      <Link href="/" className="nav-logo">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 19H19V21H5V19ZM13.84 8.28L15.25 6.87L11 2.62L6.75 6.87L8.16 8.28L11 5.44V15H13V5.44L13.84 8.28ZM19 13V17H5V13H3V17C3 18.1 3.9 19 5 19H19C20.1 19 21 18.1 21 17V13H19Z"
            fill="currentColor"
          />
        </svg>
        AgroVision AI
      </Link>

      <div className="nav-links">
        <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
          Home
        </Link>
        <Link
          href="/model-info"
          className={`nav-link ${pathname === "/model-info" ? "active" : ""}`}
        >
          Model Info
        </Link>
        <Link
          href="/prediction"
          className={`nav-link ${pathname === "/prediction" ? "active" : ""}`}
        >
          Prediction
        </Link>
      </div>

      <div className="nav-actions">
        <Link href="/prediction" className="btn-primary" style={{ borderRadius: '24px', padding: '8px 24px', fontSize: '14px' }}>
          Get Started
        </Link>
      </div>
    </nav>
  );
}
