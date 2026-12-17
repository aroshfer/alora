import { BadgeCheck, Truck, Headphones, Ruler } from "lucide-react";

const ITEMS = [
  { icon: BadgeCheck, label: "Solid Teak & Mahogany" },
  { icon: Truck, label: "Islandwide Delivery & Assembly" },
  { icon: Headphones, label: "Real Human Support" },
  { icon: Ruler, label: "Custom Orders Welcome" },
];

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <ul>
        {ITEMS.map(({ icon: Icon, label }) => (
          <li key={label}>
            <Icon size={13} /> {label}
          </li>
        ))}
      </ul>
    </div>
  );
}