
import AboutDetail from "../AboutDetail";
import awardsImage from "../../../assets/projects/education.png";

function Awards() {
  return (
    <AboutDetail
      eyebrow="Recognition"
      title="Awards"
      description="We value recognition as an opportunity to celebrate design, creativity, collaboration and the dedication behind every project."
      image={awardsImage}
      sections={[
        {
          heading: "Design Recognition",
          text: "This section highlights awards, nominations and recognition received for architectural design, innovation and project execution."
        },
        {
          heading: "Our Achievements",
          text: "We believe every achievement reflects the collective effort of the people involved in developing and delivering a project."
        },
        {
          heading: "Celebrating Excellence",
          text: "We continue to pursue design excellence through curiosity, careful research and a commitment to improving the built environment."
        }
      ]}
    />
  );
}

export default Awards;
