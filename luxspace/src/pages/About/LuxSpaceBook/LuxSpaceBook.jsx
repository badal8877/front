
import AboutDetail from "../AboutDetail";
import bookImage from "../../../assets/projects/legacy.png";

function LuxSpaceBook() {
  return (
    <AboutDetail
      eyebrow="Our Work in Print"
      title="LuxSpace Book"
      description="The LuxSpace Book is envisioned as a collection of ideas, projects, images and stories that communicate our design philosophy and creative journey."
      image={bookImage}
      sections={[
        {
          heading: "A Collection of Ideas",
          text: "Explore selected projects, design concepts and visual stories that reflect the thinking and creativity behind LuxSpace."
        },
        {
          heading: "Architecture and Design",
          text: "The book brings together architectural perspectives, material explorations and design narratives in one curated collection."
        },
        {
          heading: "Explore the Collection",
          text: "Details about the book, availability and ordering information can be added here when the publication is ready."
        }
      ]}
    />
  );
}

export default LuxSpaceBook;
