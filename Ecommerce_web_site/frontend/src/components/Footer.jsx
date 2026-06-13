import React from "react";
import { Package, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      style={{
        background: "rgba(11, 15, 25, 0.95)",
        borderTop: "1px solid var(--border-color)",
        padding: "60px 0 30px",
        marginTop: "auto",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "40px",
            marginBottom: "40px",
          }}
        >
          {/* Brand Info */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "1.4rem",
                fontWeight: 800,
                background: "linear-gradient(135deg, var(--primary), #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "20px",
              }}
            >
              <Package size={24} style={{ stroke: "url(#footer-grad)" }} />
              <span>NEXUS</span>
              <svg width="0" height="0">
                <linearGradient
                  id="footer-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </svg>
            </div>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.9rem",
                lineHeight: "1.6",
                marginBottom: "20px",
              }}
            >
              Nexus is a high-performance MERN E-Commerce store designed with
              glassmorphic styling, responsive admin panels, and lightning-fast
              checkout.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "20px",
                letterSpacing: "0.5px",
              }}
            >
              Quick Navigation
            </h4>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                padding: 0,
              }}
            >
              <li>
                <Link
                  to="/"
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.9rem",
                    transition: "var(--transition)",
                  }}
                  className="footer-link"
                >
                  Shop Products
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.9rem",
                    transition: "var(--transition)",
                  }}
                  className="footer-link"
                >
                  Your Shopping Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.9rem",
                    transition: "var(--transition)",
                  }}
                  className="footer-link"
                >
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "20px",
                letterSpacing: "0.5px",
              }}
            >
              Help & Service
            </h4>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                padding: 0,
              }}
            >
              <li
                style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}
              >
                Secure Cash on Delivery
              </li>
              <li
                style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}
              >
                24/7 Premium Support
              </li>
              <li
                style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}
              >
                Email: support@nexus-store.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "30px",
            borderTop: "1px solid var(--border-color)",
            gap: "15px",
          }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            &copy; {new Date().getFullYear()} Nexus Store. All rights reserved.
          </p>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.85rem",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            Crafted with{" "}
            <Heart
              size={14}
              style={{ color: "var(--danger)", fill: "var(--danger)" }}
            />{" "}
            for a premium experience.
          </p>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: var(--primary) !important;
          transform: translateX(4px);
          display: inline-block;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
