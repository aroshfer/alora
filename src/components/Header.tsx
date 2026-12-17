import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, Heart } from "lucide-react";
import NavBar from "./NavBar";
import { useAppContext } from "../context/AppContext";

export default function Header({ onMobileOpen }: { onMobileOpen: () => void }) {
  const navigate = useNavigate();
  const { wishlist } = useAppContext();
  const [query, setQuery] = useState("");

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(query)}`);
  };

  return (
    <header className="site-header">
      <div className="header-row">
        <button className="hamburger" onClick={onMobileOpen} aria-label="Open menu">
          <Menu size={24} />
        </button>
        <Link to="/" className="logo" aria-label="Rio Furniture home">
          <span className="wordmark">Rio<small>FURNITURE</small></span>
        </Link>
        <NavBar />
        <form className="search-box" onSubmit={submitSearch}>
          <Search size={16} />
          <input
            aria-label="Search furniture"
            placeholder="Search furniture..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
        <div className="header-icons">
          <Link className="icon-btn" to="/wishlist" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="dot">{wishlist.length}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}