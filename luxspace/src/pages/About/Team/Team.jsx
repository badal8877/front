
import AboutDetail from "../AboutDetail";
import teamImage from "../../../assets/projects/commercial.png";

function Team() {
  return (
    <AboutDetail
      eyebrow="The People Behind LuxSpace"
      title="Our Team"
      description="Our team brings together creative thinkers, architects, designers and technical professionals who share a commitment to thoughtful design and collaborative problem-solving."
      image={teamImage}
      sections={[
        {
          heading: "Creative Thinking",
          text: "We encourage our team members to question conventions, explore different perspectives and contribute original ideas to every project."
        },
        {
          heading: "Working Together",
          text: "We believe the best results emerge through collaboration. Our team works across disciplines to connect design concepts with practical solutions."
        },
        {
          heading: "Growing Together",
          text: "Learning and development are important to our studio culture. We value curiosity, knowledge sharing and the continuous development of our skills."
        }
      ]}
    />
  );
}

export default Team;
