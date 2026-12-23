
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./about.css";

// Reuse local images temporarily; replace with About Us images when available
import aboutImg from "../../assets/projects/view-all.png";
import companyImg from "../../assets/projects/single-residential.png";
import studioImg from "../../assets/projects/multi-residential.png";
import principlesImg from "../../assets/projects/hospitality.jpeg";
import teamImg from "../../assets/projects/commercial.png";
import awardsImg from "../../assets/projects/education.png";
import pressImg from "../../assets/projects/master-planning.jpg";
import careersImg from "../../assets/projects/mixed-use.png";
import bookImg from "../../assets/projects/legacy.png";
import brochureImg from "../../assets/projects/view-all.png";

// const ABOUT_CATEGORIES = [
//   {
//     id: "about-us",
//     label: "About Us",
//     image: aboutImg,
//     path: "/about-us",
//   },
//   {
//     id: "company-profile",
//     label: "Company Profile",
//     image: companyImg,
//     path: "/company-profile",
//   },
//   {
//     id: "studio",
//     label: "Studio",
//     image: studioImg,
//     path: "/studio",
//   },
//   {
//     id: "our-principles",
//     label: "Our Principles",
//     image: principlesImg,
//     path: "/our-principles",
//   },
//   {
//     id: "our-team",
//     label: "Our Team",
//     image: teamImg,
//     path: "/our-team",
//   },
//   {
//     id: "awards",
//     label: "Awards",
//     image: awardsImg,
//     path: "/awards",
//   },
//   {
//     id: "press",
//     label: "Press",
//     image: pressImg,
//     path: "/press",
//   },
//   {
//     id: "careers",
//     label: "Careers",
//     image: careersImg,
//     path: "/careers",
//   },
//   {
//     id: "luxspace-book",
//     label: "LuxSpace Book",
//     image: bookImg,
//     path: "/luxspace-book",
//   },
//   {
//     id: "brochure-downloads",
//     label: "Brochure Downloads",
//     image: brochureImg,
//     path: "/brochure-downloads",
//   },
// ];
const ABOUT_CATEGORIES = [
 {
  id: "about-us",
  label: "About Us",
  image: aboutImg,
  path: "/about/AboutUS",
},
  {
    id: "company-profile",
    label: "Company Profile",
    image: companyImg,
    path: "/about/company-profile",
  },
  {
    id: "studio",
    label: "Studio",
    image: studioImg,
    path: "/about/studio",
  },
  {
    id: "our-principles",
    label: "Our Principles",
    image: principlesImg,
    path: "/about/our-principles",
  },
  {
    id: "our-team",
    label: "Our Team",
    image: teamImg,
    path: "/about/our-team",
  },
  {
    id: "awards",
    label: "Awards",
    image: awardsImg,
    path: "/about/awards",
  },
  {
    id: "press",
    label: "Press",
    image: pressImg,
    path: "/about/press",
  },
  {
    id: "careers",
    label: "Careers",
    image: careersImg,
    path: "/about/careers",
  },
  {
    id: "luxspace-book",
    label: "LuxSpace Book",
    image: bookImg,
    path: "/about/luxspace-book",
  },
  {
    id: "brochure-downloads",
    label: "Brochure Downloads",
    image: brochureImg,
    path: "/about/brochure-downloads",
  },
];
function About({ isOpen = true, onClose }) {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState(
    ABOUT_CATEGORIES[0]
  );

  const [activeImage, setActiveImage] = useState(
    ABOUT_CATEGORIES[0].image
  );

  const [animationKey, setAnimationKey] = useState(0);

  if (!isOpen) {
    return null;
  }

  // Change image when hovering over a menu item
  const handleCategoryHover = (category) => {
    if (category.image !== activeImage) {
      setActiveImage(category.image);
      setAnimationKey((previousKey) => previousKey + 1);
    }
  };

  // Select menu item and navigate to its page
  const handleCategoryClick = (category) => {
     setSelectedCategory(category);
    navigate(category.path);

    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="about-page">
      <main className="about-menu-overlay">

        {/* Left Image Panel */}
        <section className="about-image-panel">
          <img
            key={animationKey}
            src={activeImage}
            alt={`${selectedCategory.label} visual`}
            className="about-image"
          />
        </section>

        {/* Right Content Panel */}
        <section className="about-content-panel">

          {onClose && (
            <button
              type="button"
              className="about-close-button"
              onClick={onClose}
              aria-label="Close About Us menu"
            >
              ✕
            </button>
          )}

          <nav className="about-categories-wrapper" aria-label="About Us menu">
            <ul className="about-categories-list">
              {ABOUT_CATEGORIES.map((category) => {
                const isSelected =
                  selectedCategory.id === category.id;

                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      className={`about-category-btn ${
                        isSelected ? "active" : ""
                      }`}
                      onMouseEnter={() =>
                        handleCategoryHover(category)
                      }
                      onFocus={() =>
                        handleCategoryHover(category)
                      }
                      onClick={() =>
                        handleCategoryClick(category)
                      }
                      aria-pressed={isSelected}
                    >
                      {category.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

        </section>
      </main>
    </div>
  );
}

export default About;

