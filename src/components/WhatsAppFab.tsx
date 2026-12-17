import { useEffect, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../utils/contact";

export default function WhatsAppFab() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: "0px 0px -10% 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className={`fab${hidden ? " fab-hidden" : ""}`}
      href={waLink("Hi, I'd like to know more about your furniture.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
