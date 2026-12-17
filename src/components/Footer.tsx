import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { waLink, telLink, PHONE_DISPLAY } from "../utils/contact";
import WhatsAppIcon from "./WhatsAppIcon";

const contactLink = waLink("Hi, I'd like to get in touch with Rio Furniture.");

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <span className="wordmark">Rio<small>FURNITURE</small></span>
            <p className="about">
              At Rio Furniture, we're committed to bringing solid teak and mahogany, handcrafted furniture to your
              door, with honest pricing, islandwide delivery and a reliable, easy shopping experience.
            </p>
          </div>
          <div>
            <h4>Useful Links</h4>
            <ul>
              <li>
                <a href={contactLink} target="_blank" rel="noopener noreferrer">Contact</a>
              </li>
              <li>
                <Link to="/faq">Policies &amp; FAQs</Link>
              </li>
              <li>
                <a href={waLink("Hi, I'd like to enquire about a custom furniture order.")} target="_blank" rel="noopener noreferrer">
                  Custom Orders
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Visit Us</h4>
            <div className="loc-block">
              <strong>Workshop</strong>
              <span style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                <MapPin size={13} style={{ marginTop: 3, flexShrink: 0 }} /> 8, 6th Lane, Lunawa, Moratuwa, Sri Lanka
              </span>
              <span style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 4 }}>
                <Phone size={13} /> {PHONE_DISPLAY}
              </span>
            </div>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <p style={{ fontSize: 13, marginBottom: 14 }}>
              Questions about a piece, delivery, or a custom order? Reach us directly.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <a href={contactLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="footer-contact-btn">
                <WhatsAppIcon size={16} />
              </a>
              <a href={telLink()} aria-label="Call us" className="footer-contact-btn">
                <Phone size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rio Furniture. All rights reserved.</span>
          <span>Made with care in Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}