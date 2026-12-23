
import AboutDetail from "../AboutDetail";
import studioImage from "../../../assets/projects/multi-residential.png";

function Studio() {
  return (
    <AboutDetail
      eyebrow="Inside LuxSpace"
      title="Our Studio"
      description="Our studio is a collaborative environment where ideas, research and design come together. We encourage open discussion, creative exploration and shared learning throughout the design process."
      image={studioImage}
      sections={[
        {
          heading: "A Collaborative Environment",
          text: "Our studio brings together people with different skills and perspectives. Collaboration helps us explore ideas from multiple angles and develop stronger design outcomes."
        },
        {
          heading: "Design Process",
          text: "From initial research and concept development to detailed design and documentation, we approach each stage with care, curiosity and attention to detail."
        },
        {
          heading: "Continuous Exploration",
          text: "We value experimentation, new technologies, materials and methods that can contribute to better architectural solutions."
        }
      ]}
    />
  );
}

export default Studio;
