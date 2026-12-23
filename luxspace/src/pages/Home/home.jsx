import { useState } from "react";
import { Link } from "react-router-dom";

import "./home.css";

import heroVideo from "../../assets/video/background.mp4";
import exhibitionImage from "../../assets/image/Yamuna.png";

// Import shared project data
import { projectData } from "../Projects/ProjectGallery/projectData"; 
import { storiesData } from "../Stories/StoriesDetails/storiesData";

const sections = [
  {
    type: "content",
    title:
      "Shaped by Place Exhibition: SAOTA Marks Forty Years of Architectural Practice",
    description: (
      <>
        This October, discover <em>Shaped by Place</em>, a free public
        exhibition exploring the forces that shape architecture and the
        way we live. Explore contemporary architecture, innovative
        design, and the relationship between culture, landscape, and
        place.
      </>
    ),
    linkText:
      "Visit our Shaped by Place site to explore the exhibition, discover more, and plan your visit.",
  },
];

// =====================================
// FEATURED PROJECTS
// =====================================

function FeaturedProjects() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Get featured projects from projectData.js
  const featuredProjects = projectData.filter(
    (project) => project.category === "feature-project"
  );

  const next = () => {
    setActiveIndex(
      (current) => (current + 1) % featuredProjects.length
    );
  };

  const previous = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + featuredProjects.length) %
        featuredProjects.length
    );
  };

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section className="featured-projects" id="projects">
      <h2>Featured Projects</h2>

      <div className="projects-carousel">
        <div
          className="projects-track"
          style={{
            transform: `translateX(calc(${activeIndex} * (-50% - 21px)))`,
          }}
        >
          {featuredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <Link
                to="/projects/gallery?category=feature-project"
                className="project-link"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <p className="project-country">
                  {project.location}
                </p>

                <h3>{project.title}</h3>
              </Link>
            </article>
          ))}
        </div>

        {featuredProjects.length > 1 && (
          <>
            <button
              className="carousel-arrow carousel-prev"
              onClick={previous}
              aria-label="Previous project"
              type="button"
            >
              &#10094;
            </button>

            <button
              className="carousel-arrow carousel-next"
              onClick={next}
              aria-label="Next project"
              type="button"
            >
              &#10095;
            </button>
          </>
        )}
      </div>
    </section>
  );
}
// =====================================
// Latest Stories
// =====================================

// function LatestStories() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Get featured projects from projectData.js
//   const featuredProjects = projectData.filter(
//     (project) => project.category === "feature-project"
//   );

//   const next = () => {
//     setActiveIndex(
//       (current) => (current + 1) % featuredProjects.length
//     );
//   };

//   const previous = () => {
//     setActiveIndex(
//       (current) =>
//         (current - 1 + featuredProjects.length) %
//         featuredProjects.length
//     );
//   };

//   if (featuredProjects.length === 0) {
//     return null;
//   }

//   return (
//     <section className="featured-projects" id="projects">
//       <h2>Latest Stories</h2>

//       <div className="projects-carousel">
//         <div
//           className="projects-track"
//           style={{
//             transform: `translateX(calc(${activeIndex} * (-50% - 21px)))`,
//           }}
//         >
//           {featuredProjects.map((project) => (
//             <article className="project-card" key={project.id}>
//               <Link
//                 to="/projects/gallery?category=feature-project"
//                 className="project-link"
//               >
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   loading="lazy"
//                 />

//                 <p className="project-country">
//                   {project.location}
//                 </p>

//                 <h3>{project.title}</h3>
//               </Link>
//             </article>
//           ))}
//         </div>

//         {featuredProjects.length > 1 && (
//           <>
//             <button
//               className="carousel-arrow carousel-prev"
//               onClick={previous}
//               aria-label="Previous project"
//               type="button"
//             >
//               &#10094;
//             </button>

//             <button
//               className="carousel-arrow carousel-next"
//               onClick={next}
//               aria-label="Next project"
//               type="button"
//             >
//               &#10095;
//             </button>
//           </>
//         )}
//       </div>
//     </section>
//   );
// }

function LatestStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Get all stories sorted by publication date (newest first)
  const latestStories = [...storiesData].sort(
    (a, b) =>
      new Date(b.publishedAt) - new Date(a.publishedAt)
  );

  const next = () => {
    setActiveIndex(
      (current) => (current + 1) % latestStories.length
    );
  };

  const previous = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + latestStories.length) %
        latestStories.length
    );
  };

  if (latestStories.length === 0) {
    return null;
  }

  return (
    <section className="featured-projects" id="latest-stories">
      <h2>Latest Stories</h2>

      <div className="projects-carousel">
        <div
          className="projects-track"
          style={{
            transform: `translateX(calc(${activeIndex} * (-50% - 21px)))`,
          }}
        >
          {latestStories.map((story) => (
            <article className="project-card" key={story.id}>
              <Link
                to={`/stories/${story.slug}`}
                className="project-link"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  loading="lazy"
                />

                <p className="project-country">
                  {story.category}
                </p>

                <h3>{story.title}</h3>

                <p className="project-date">
                  {story.date}
                </p>
              </Link>
            </article>
          ))}
        </div>

        {latestStories.length > 1 && (
          <>
            <button
              className="carousel-arrow carousel-prev"
              onClick={previous}
              aria-label="Previous story"
              type="button"
            >
              &#10094;
            </button>

            <button
              className="carousel-arrow carousel-next"
              onClick={next}
              aria-label="Next story"
              type="button"
            >
              &#10095;
            </button>
          </>
        )}
      </div>
    </section>
  );
}

// =====================================
// HOME PAGE
// =====================================

function Home() {
  return (
    <div className="home-page">

      {/* Fixed background video */}
      <div className="background-video" aria-hidden="true">
        <video autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="video-overlay" />
      </div>

      {/* Initial full-screen video */}
      <section
        className="hero-section"
        aria-label="Introduction"
      />

      {/* Scrolling content */}
      <main className="scroll-content">

        {/* Exhibition content sections */}
        {sections.map((section, index) => (
          <section
            className="content-section"
            key={section.title}
          >
            <div className="content-card">

              <div className="content-image">
                <img
                  src={exhibitionImage}
                  alt="Architectural exhibition"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>

              <div className="content-text">
                <h2>{section.title}</h2>

                <p>{section.description}</p>

                <a href="#projects">
                  {section.linkText}
                </a>
              </div>

            </div>
          </section>
        ))}

        {/* Featured Projects */}
        <FeaturedProjects />

        {/* Company Profile */}
        <section
          className="company-profile"
          id="company-profile"
        >
          <h2>Company Profile</h2>

          <p>
            Providing luxury to sensible habitable spaces.
            We at LuxSpace believe that luxury can be achieved
            through the careful selection of materials, the purity
            of form, and the seamless integration of function with
            aesthetics. This approach prioritizes clean lines,
            open spaces, and an intuitive design that evokes a
            sense of tranquility and sophistication without
            overwhelming the senses. By focusing on quality
            over quantity, every element in the design serves
            a purpose, contributing to an overall atmosphere of
            refined elegance. The vision of luxury becomes not
            a display of excess, but a space where the beauty
            of simplicity offers a timeless sense of comfort
            and grace.
          </p>
        </section>
          {/* Latest Stories */}
           <LatestStories />

      </main>
    </div>
  );
}

export default Home;
