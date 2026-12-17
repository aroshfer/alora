import { Phone } from "lucide-react";
import { waLink, telLink } from "../../utils/contact";
import WhatsAppIcon from "../WhatsAppIcon";

const FAQS = [
  {
    q: "Do you deliver islandwide?",
    a: "Yes, we deliver and assemble furniture across Sri Lanka. Message us on WhatsApp with your address and we'll confirm the delivery timeline for your area.",
  },
  {
    q: "What materials do you work with?",
    a: "We build exclusively in solid teak and mahogany, so every piece is genuine hardwood rather than veneer or particleboard.",
  },
  {
    q: "Can I get a custom size, finish, or design?",
    a: "Yes, most of our furniture can be custom-built. Send us your room size, preferred finish, and any reference photos on WhatsApp and our workshop will quote it for you.",
  },
  {
    q: "How do I place an order?",
    a: "Tap Enquire on WhatsApp (or Call) on any product, or on this page, and our team will confirm pricing, timeline, and delivery details with you directly.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Message us on WhatsApp or give us a call to discuss payment options available for your order.",
  },
  {
    q: "What if there's an issue after delivery?",
    a: "Reach out to us on WhatsApp or by phone and we'll help sort it out.",
  },
];

export default function Faq() {
  return (
    <div className="wrap faq-page">
      <div className="faq-head">
        <span className="eyebrow">Support</span>
        <h1>Policies &amp; FAQs</h1>
        <p>Answers to what customers ask us most. Still have a question? Reach out directly.</p>
      </div>

      <div className="faq-list">
        {FAQS.map((item) => (
          <div className="faq-item" key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </div>

      <div className="faq-cta">
        <h3>Still have questions?</h3>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            className="add-btn"
            style={{ flex: "0 0 auto" }}
            href={waLink("Hi, I have a question about Rio Furniture.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={15} /> Chat on WhatsApp
          </a>
          <a className="call-btn" style={{ width: "auto", padding: "0 20px", gap: 8 }} href={telLink()}>
            <Phone size={16} /> Call Us
          </a>
        </div>
      </div>
    </div>
  );
}