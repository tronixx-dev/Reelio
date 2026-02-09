import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      {/* LEFT */}
      <div className="navbar__left">
        <h1 className="navbar__logo">Reelio</h1>
      </div>

      {/* RIGHT */}
      <div className="navbar__right">
        <span className="navbar__link">Shows</span>
        <span className="navbar__link">Movies</span>
        <span className="navbar__link">Categories</span>

        <div className="navbar__profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="Profile"
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
