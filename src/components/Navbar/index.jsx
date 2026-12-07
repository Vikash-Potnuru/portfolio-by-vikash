import { useState } from "react";
import "./index.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = [["Home","#home"],["About","#about"],["Skills","#skills"],
    ["Education","#education"],["Projects","#projects"],["Contact","#contact"]];

  function closeMenu() { setMenuOpen(false); }

  return (
    <header className="navbar">
      <div className="nav-container">
        <a className="nav-logo" href="#home" onClick={closeMenu}>VIKASH<span>.</span></a>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {items.map(item => <a key={item[0]} href={item[1]} onClick={closeMenu}>{item[0]}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk ↗</a>
        </nav>
      </div>
    </header>
  );
}
export default Navbar;
