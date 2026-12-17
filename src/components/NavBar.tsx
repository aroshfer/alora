import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { CATEGORIES } from "../data/categories";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-item nav-item-mega">
          <Link to="/shop">
            Shop by Category <ChevronDown size={13} />
          </Link>
          <div className="mega-dropdown">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              return (
                <Link to={`/category/${c.id}`} key={c.id} className="mega-item">
                  <span className="mega-icon">
                    <Icon size={17} />
                  </span>
                  {c.name}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="nav-item">
          <Link to="/shop">All Products</Link>
        </div>
      </div>
    </nav>
  );
}
