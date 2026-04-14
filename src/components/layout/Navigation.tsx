import React from "react";
import Link from "next/link";
import { Section, Column } from "./Containers";

export const Header = () => {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", zIndex: 100 }}>
      <Section boxed={false} className="header-section" style={{ borderBottom: "1px solid var(--gutenverse-border-input)" }}>
        <div className="container flex w-full">
          <Column width={{ desktop: 50, mobile: 50 }} className="align-center" style={{ height: "80px", justifyContent: "flex-start", flexDirection: "row" }}>
            <Link href="/" style={{ fontSize: "24px", fontWeight: "700", color: "var(--gutenverse-white)", fontFamily: "var(--font-sumana)" }}>
              Samundri Chicks
            </Link>
          </Column>
          <Column width={{ desktop: 50, mobile: 50 }} style={{ height: "80px", justifyContent: "flex-end", flexDirection: "row", alignItems: "center" }}>
            <nav className="guten-nav-menu" style={{ justifyContent: "flex-end" }}>
              <Link href="/" className="active">Home</Link>
              <Link href="/about">About Us</Link>
              <Link href="/services">Services</Link>
              <Link href="/reservation">Reservation</Link>
            </nav>
            <div className="mobile-menu-toggle" style={{ marginLeft: "auto" }}>
              <i className="fas fa-bars"></i>
            </div>
          </Column>
        </div>
      </Section>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer style={{ background: "var(--gutenverse-primary)", color: "var(--gutenverse-white)", padding: "100px 0 32px" }}>
      <div className="container">
        <div className="flex w-full" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: "40px" }}>
          {/* Brand Column */}
          <Column width={{ desktop: 30, tablet: 100, mobile: 100 }}>
            <Link href="/" style={{ fontSize: "28px", fontWeight: "700", color: "var(--gutenverse-white)", fontFamily: "var(--font-sumana)", marginBottom: "20px", display: "block" }}>
              Samundri Chicks
            </Link>
            <p style={{ color: "var(--gutenverse-dark-text-secondary)", lineHeight: "1.8", marginBottom: "24px" }}>
              Founded in 1982, we are Pakistan's leading integrated poultry system, delivering excellence from breeder farms to hatchery and commercial operations.
            </p>
            <div className="social-icons-wrapper">
              <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-whatsapp"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
            </div>
          </Column>

          {/* Quick Links */}
          <Column width={{ desktop: 20, tablet: 50, mobile: 100 }}>
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-link-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="#our-story">Our Story</Link></li>
              <li><Link href="#why-choose-us">Why Choose Us</Link></li>
              <li><Link href="#services">Our Services</Link></li>
            </ul>
          </Column>

          {/* Products */}
          <Column width={{ desktop: 20, tablet: 50, mobile: 100 }}>
            <h4 className="footer-heading">Solutions</h4>
            <ul className="footer-link-list">
              <li><Link href="#chicks">Day-Old Chicks</Link></li>
              <li><Link href="#eggs">Commercial Eggs</Link></li>
              <li><Link href="#tech-support">Technical Support</Link></li>
              <li><Link href="#hatchery">Hatchery Systems</Link></li>
            </ul>
          </Column>

          {/* Contact Info */}
          <Column width={{ desktop: 25, tablet: 100, mobile: 100 }}>
            <h4 className="footer-heading">Contact Us</h4>
            <div className="contact-info-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Samundri, Punjab, Pakistan</span>
            </div>
            <div className="contact-info-item">
              <i className="fas fa-phone-alt"></i>
              <span>+92 3XX XXXXXXX</span>
            </div>
            <div className="contact-info-item">
              <i className="fas fa-envelope"></i>
              <span>info@samundrichicks.com</span>
            </div>
          </Column>
        </div>

        {/* Bottom Strip */}
        <div style={{ marginTop: "80px", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "32px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
          <p style={{ color: "var(--gutenverse-dark-text-secondary)", fontSize: "14px" }}>
            Copyright © 2025 Samundri Chicks. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            <Link href="/privacy" style={{ color: "var(--gutenverse-dark-text-secondary)", fontSize: "14px" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: "var(--gutenverse-dark-text-secondary)", fontSize: "14px" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
