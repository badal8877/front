import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./projects.css";

import viewAllImg from "../../assets/projects/view-all.png";
import singleResImg from "../../assets/projects/single-residential.png";
import multiResImg from "../../assets/projects/multi-residential.png";
import hospitalityImg from "../../assets/projects/hospitality.jpeg";
import commercialImg from "../../assets/projects/commercial.png";
import educationImg from "../../assets/projects/education.png";
import masterPlanningImg from "../../assets/projects/master-planning.jpg";
import mixedUseImg from "../../assets/projects/mixed-use.png";
import legacyImg from "../../assets/projects/legacy.png";
import FeatureProjectImg from "../../assets/projects/legacy.png";

const PROJECT_CATEGORIES = [
  {
    id: "view-all",
    label: "View all",
    image: viewAllImg,
    path: "/projects/gallery?category=all",
  },
  {
    id: "single-residential",
    label: "Single Residential",
    image: singleResImg,
    path: "/projects/gallery?category=single-residential",
  },
  {
    id: "multi-residential",
    label: "Multi Residential",
    image: multiResImg,
    path: "/projects/gallery?category=multi-residential",
  },
  {
    id: "hospitality",
    label: "Hospitality",
    image: hospitalityImg,
    path: "/projects/gallery?category=hospitality",
  },
  {
    id: "commercial",
    label: "Commercial",
    image: commercialImg,
    path: "/projects/gallery?category=commercial",
  },
  {
    id: "education",
    label: "Education",
    image: educationImg,
    path: "/projects/gallery?category=education",
  },
  {
    id: "master-planning",
    label: "Master Planning",
    image: masterPlanningImg,
    path: "/projects/gallery?category=master-planning",
  },
  {
    id: "mixed-use",
    label: "Mixed Use",
    image: mixedUseImg,
    path: "/projects/gallery?category=mixed-use",
  },
  {
    id: "legacy",
    label: "Legacy",
    image: legacyImg,
    path: "/projects/gallery?category=legacy",
  },
  {
    id: "feature-project",
    label: "Feature Project",
    image: FeatureProjectImg,
    path: "/projects/gallery?category=feature-project",
  },
];

function Projects({ isOpen = true, onClose }) {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState(
    PROJECT_CATEGORIES[0]
  );

  const [activeImage, setActiveImage] = useState(
    PROJECT_CATEGORIES[0].image
  );

  const [animationKey, setAnimationKey] = useState(0);

  if (!isOpen) {
    return null;
  }

  const handleCategoryHover = (category) => {
    if (category.image !== activeImage) {
      setActiveImage(category.image);
      setAnimationKey((previousKey) => previousKey + 1);
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);

    // Navigate to the shared project gallery
    navigate(category.path);

    // Close the menu if it is being displayed as an overlay
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="projects-page">
      <main className="project-menu-overlay">

        {/* Left Image Panel */}
        <section className="project-image-panel">
          <img
            key={animationKey}
            src={activeImage}
            alt={`${selectedCategory.label} architectural project`}
            className="project-image"
          />
        </section>

        {/* Right Category Panel */}
        <section className="project-content-panel">

          {onClose && (
            <button
              type="button"
              className="close-button"
              onClick={onClose}
              aria-label="Close projects menu"
            >
              &#x2715;
            </button>
          )}

          <nav
            className="categories-wrapper"
            aria-label="Project categories"
          >
            <ul className="categories-list">
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected =
                  selectedCategory.id === category.id;

                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      className={`category-btn ${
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

export default Projects;
