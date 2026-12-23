
import AboutDetail from "../AboutDetail";
import careersImage from "../../../assets/projects/mixed-use.png";

function Careers() {
  return (
    <AboutDetail
      eyebrow="Work With Us"
      title="Careers"
      description="We are interested in people who are curious, motivated and passionate about architecture, design and the built environment."
      image={careersImage}
      sections={[
        {
          heading: "Join Our Studio",
          text: "We welcome individuals who enjoy creative challenges, collaborative working and the opportunity to contribute to meaningful design projects."
        },
        {
          heading: "Who We Look For",
          text: "We value creative thinking, attention to detail, communication skills and a willingness to learn and develop professionally."
        },
        {
          heading: "Applications",
          text: "If you are interested in working with LuxSpace, visit our Contact page to enquire about current opportunities and application requirements."
        }
      ]}
    />
  );
}

export default Careers;
