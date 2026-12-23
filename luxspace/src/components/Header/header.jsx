// import "./header.css";
// import { Link } from "react-router-dom";

// function Header() {
//   return (
//     <header className="site-header">
//       <div className="header-container">

//         {/* Logo */}
//         <div className="logo">
//           <Link to="/">LuxSpace</Link>

//         </div>

//         {/* Desktop Navigation */}
//         <nav className="desktop-nav">

//           <Link to="/">Home</Link>
//           <Link to="/projects">Projects</Link>
//           <Link to="/about">About Us</Link>
//           <Link to="/stories">Stories</Link>
//           <Link to="/contact">Contact</Link>
//         </nav>

//         {/* Search */}
//         <button className="search-button" aria-label="Search">
//           <svg
//             width="22"
//             height="22"
//             viewBox="0 0 24 24"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <circle
//               cx="11"
//               cy="11"
//               r="6.5"
//               stroke="currentColor"
//               strokeWidth="1.8"
//             />

//             <line
//               x1="16"
//               y1="16"
//               x2="21"
//               y2="21"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               strokeLinecap="round"
//             />
//           </svg>
//         </button>

//         {/* Mobile Menu */}
//         <button className="mobile-menu-button" aria-label="Open menu">
//           <span></span>
//           <span></span>
//           <span></span>
//         </button>

//       </div>
//     </header>
//   );
// }

// export default Header;


import { useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";
import Search from "../FileSearch/FileSearch";

function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-container">

          {/* Logo */}
          <div className="logo">
            <Link to="/" onClick={closeMobileMenu}>
              LuxSpace
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/about">About Us</Link>
            <Link to="/stories">Stories</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          {/* Search */}
          <button
            type="button"
            className="search-button"
            aria-label="Open search"
            onClick={() => {
              setSearchOpen(true);
              closeMobileMenu();
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="11"
                cy="11"
                r="6.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <line
                x1="16"
                y1="16"
                x2="21"
                y2="21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={`mobile-menu-button ${mobileMenuOpen ? "active" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((previous) => !previous)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${mobileMenuOpen ? "open" : ""}`}>
          <Link to="/" onClick={closeMobileMenu}>Home</Link>
          <Link to="/projects" onClick={closeMobileMenu}>Projects</Link>
          <Link to="/about" onClick={closeMobileMenu}>About Us</Link>
          <Link to="/stories" onClick={closeMobileMenu}>Stories</Link>
          <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>
        </nav>
      </header>

      {/* Search Overlay */}
      <Search
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

export default Header;
