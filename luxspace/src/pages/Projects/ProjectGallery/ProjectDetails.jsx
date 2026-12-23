import { useParams, useNavigate } from "react-router-dom";
import "./ProjectDetails.css";

import { projectData } from "./projectData";

function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const project = projectData.find(
    (item) => String(item.id) === projectId
  );

  if (!project) {
    return (
      <section className="project-not-found">
        <h1>Project Not Found</h1>

        <button onClick={() => navigate("/projects/gallery?category=all")}>
          Back to Projects
        </button>
      </section>
    );
  }

  const projectImages =
    project.images?.length > 0
      ? project.images
      : [project.image];

  return (
    <main className="project-details-page">

      {/* Project Heading */}
      <section className="project-details-header">

        <button
          className="project-back-button"
          onClick={() =>
            navigate(
              `/projects/gallery?category=${project.category}`
            )
          }
        >
          ← Back to {project.category.replaceAll("-", " ")}
        </button>

        <h1>{project.title}</h1>

        <p className="details-location">
          {project.location}
        </p>

        <p className="details-description">
          {project.description}
        </p>

      </section>

      {/* All Project Images */}
      <section className="project-details-gallery">

        {projectImages.map((image, index) => (
          <div
            className="project-details-image"
            key={`${project.id}-${index}`}
          >
            <img
              src={image}
              alt={`${project.title} - Image ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

      </section>

    </main>
  );
}

export default ProjectDetails;