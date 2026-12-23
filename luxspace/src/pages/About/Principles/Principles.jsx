
import AboutDetail from "../AboutDetail";
import principlesImage from "../../../assets/projects/hospitality.jpeg";

function Principles() {
  return (
    <AboutDetail
      eyebrow="What Guides Us"
      title="Our Principles"
      description="Our principles shape the way we think, design and work. They guide our decisions and help us create architecture that is meaningful, responsible and connected to its surroundings."
      image={principlesImage}
      sections={[
        {
          heading: "Context and Place",
          text: "Every project begins with an understanding of its location, landscape, climate, culture and surroundings. We believe architecture should respond meaningfully to the place it occupies."
        },
        {
          heading: "Purposeful Design",
          text: "We focus on creating spaces that balance aesthetics, functionality, comfort and long-term usability."
        },
        {
          heading: "Innovation",
          text: "We remain open to new ideas, technologies and materials that can improve the quality and performance of our designs."
        },
        {
          heading: "Responsibility",
          text: "We consider environmental impact, resource use and long-term value as important parts of the design process."
        }
      ]}
    />
  );
}

export default Principles;
