import { useSearchParams, useNavigate } from "react-router-dom";
import "./ProjectGallery.css";

import singleResImg from "../../../assets/projects/single-residential.png";
import multiResImg from "../../../assets/projects/multi-residential.png";
import hospitalityImg from "../../../assets/projects/hospitality.jpeg";
import commercialImg from "../../../assets/projects/commercial.png";
import educationImg from "../../../assets/projects/education.png";
import masterPlanningImg from "../../../assets/projects/master-planning.jpg";
import mixedUseImg from "../../../assets/projects/mixed-use.png";
import legacyImg from "../../../assets/projects/legacy.png";
import FeatureProjectImg from "../../../assets/projects/mixed-use.png";

import { projectData } from "./projectData";

// Project categories
const categories = [
    {
        label: "Single Residential",
        value: "single-residential",
        image: singleResImg,
    },
    {
        label: "Multi Residential",
        value: "multi-residential",
        image: multiResImg,
    },
    {
        label: "Hospitality",
        value: "hospitality",
        image: hospitalityImg,
    },
    {
        label: "Commercial",
        value: "commercial",
        image: commercialImg,
    },
    {
        label: "Education",
        value: "education",
        image: educationImg,
    },
    {
        label: "Master Planning",
        value: "master-planning",
        image: masterPlanningImg,
    },
    {
        label: "Mixed Use",
        value: "mixed-use",
        image: mixedUseImg,
    },
    {
        label: "Legacy",
        value: "legacy",
        image: legacyImg,
    },
     {
        label: "Feature Project",
        value: "feature-project",
        image: FeatureProjectImg,
    },
];

function ProjectGallery() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const selectedCategory = searchParams.get("category") || "all";

    // Check valid category
    const validCategory =
        selectedCategory === "all" ||
        categories.some(
            (category) => category.value === selectedCategory
        );

    // Navigate to selected category
    const handleCategoryClick = (category) => {
        navigate(`/projects/gallery?category=${category}`);
    };

    // Navigate to individual project details
    const handleProjectClick = (projectId) => {
        navigate(`/projects/${projectId}`);
    };

    // Invalid category URL
    if (!validCategory) {
        return (
            <section className="filtered-projects-page">
                <div className="no-projects">
                    <h1>Category Not Found</h1>

                    <p>
                        The selected project category does not exist.
                    </p>

                    <button
                        className="back-to-categories"
                        onClick={() => handleCategoryClick("all")}
                    >
                        ← View All Projects
                    </button>
                </div>
            </section>
        );
    }

    // =====================================
    // VIEW ALL CATEGORY OVERVIEW
    // =====================================

    if (selectedCategory === "all") {
        return (
            <section className="project-overview-page">

                <div className="project-overview-intro">
                    <h1>Projects</h1>

                    <p>
                        LuxSpace projects embody life, space, and light,
                        delivering architecture that is innovative,
                        refined, and timeless – powerfully integrating
                        form, function, and context into each design.
                    </p>
                </div>

                <div className="project-category-grid">

                    {categories.map((category) => (
                        <article
                            className="project-category-card"
                            key={category.value}
                            onClick={() =>
                                handleCategoryClick(category.value)
                            }
                            role="link"
                            tabIndex={0}
                            onKeyDown={(event) => {
                                if (
                                    event.key === "Enter" ||
                                    event.key === " "
                                ) {
                                    event.preventDefault();
                                    handleCategoryClick(category.value);
                                }
                            }}
                        >
                            <h2>{category.label}</h2>

                            <div className="project-category-image">
                                <img
                                    src={category.image}
                                    alt={category.label}
                                    loading="lazy"
                                />
                            </div>
                        </article>
                    ))}

                </div>
            </section>
        );
    }

    // =====================================
    // FILTERED PROJECT GALLERY
    // =====================================

    const filteredProjects = projectData.filter(
        (project) => project.category === selectedCategory
    );

    const selectedCategoryName =
        categories.find(
            (category) => category.value === selectedCategory
        )?.label || "Projects";

    return (
        <section className="filtered-projects-page">

            {/* Page Heading */}
            <div className="filtered-projects-heading">

                <button
                    className="back-to-categories"
                    onClick={() => handleCategoryClick("all")}
                >
                    ← All Projects
                </button>

                <h1>{selectedCategoryName}</h1>

                <p className="project-count">
                    {filteredProjects.length}{" "}
                    {filteredProjects.length === 1
                        ? "Project"
                        : "Projects"}
                </p>
            </div>

            {/* Category Navigation */}
            <nav
                className="project-filter-navigation"
                aria-label="Filter projects by category"
            >
                <button
                    className={`project-filter-btn ${
                        selectedCategory === "all" ? "active" : ""
                    }`}
                    onClick={() => handleCategoryClick("all")}
                >
                    View All
                </button>

                {categories.map((category) => (
                    <button
                        key={category.value}
                        className={`project-filter-btn ${
                            selectedCategory === category.value
                                ? "active"
                                : ""
                        }`}
                        onClick={() =>
                            handleCategoryClick(category.value)
                        }
                    >
                        {category.label}
                    </button>
                ))}
            </nav>

            {/* Project Cards */}
            {filteredProjects.length > 0 ? (

                <div className="filtered-projects-grid">

                    {filteredProjects.map((project) => (

                        <article
                            className="filtered-project-card"
                            key={project.id}
                        >

                            {/* Project Image */}
                            <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                            />

                            {/* Project Information */}
                            <div className="project-card-content">

                                {/* Clickable Project Title */}
                                <h2>
                                    <button
                                        type="button"
                                        className="project-title-link"
                                        onClick={() =>
                                            handleProjectClick(project.id)
                                        }
                                    >
                                        {project.title}
                                    </button>
                                </h2>

                                <p className="project-location">
                                    {project.location}
                                </p>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                {/* View Project Link */}
                                <button
                                    type="button"
                                    className="view-project-link"
                                    onClick={() =>
                                        handleProjectClick(project.id)
                                    }
                                >
                                    View Project →
                                </button>

                            </div>
                        </article>

                    ))}

                </div>

            ) : (

                <div className="no-projects">

                    <h2>No Projects Available</h2>

                    <p>
                        There are currently no projects available
                        in the {selectedCategoryName} category.
                    </p>

                    <button
                        className="back-to-categories"
                        onClick={() => handleCategoryClick("all")}
                    >
                        ← Explore All Projects
                    </button>

                </div>

            )}

        </section>
    );
}

export default ProjectGallery;

