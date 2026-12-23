
import AboutDetail from "../AboutDetail";
import companyImage from "../../../assets/projects/single-residential.png";

function CompanyProfile() {
  return (
    <AboutDetail
      eyebrow="Discover LuxSpace"
      title="Company Profile"
      description="LuxSpace is an architecture and design studio focused on creating thoughtful, functional and timeless spaces. We bring together creativity, technical expertise and a collaborative approach to every project."
      image={companyImage}
      sections={[
        {
          heading: "Who We Are",
          text: "We are a multidisciplinary architecture and design studio committed to exploring new possibilities in the built environment. Our work combines design thinking, practical knowledge and attention to detail."
        },
        {
          heading: "What We Do",
          text: "Our work spans architectural design, residential environments, commercial spaces, hospitality projects and interior design. We approach every project with a focus on its context, purpose and people."
        },
        {
          heading: "Our Approach",
          text: "We believe successful architecture comes from understanding the needs of each project and translating them into clear, considered design solutions."
        }
      ]}
    />
  );
}

export default CompanyProfile;
