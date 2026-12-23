
import AboutDetail from "../AboutDetail";
import brochureImage from "../../../assets/projects/view-all.png";

function Brochures() {
  return (
    <AboutDetail
      eyebrow="Resources"
      title="Brochure Downloads"
      description="Explore LuxSpace brochures and studio resources to learn more about our approach, capabilities and selected architectural work."
      image={brochureImage}
      sections={[
        {
          heading: "Company Brochure",
          text: "An introduction to LuxSpace, our studio, design philosophy and architectural services. Add your company brochure download link when the PDF is ready."
        },
        {
          heading: "Project Portfolio",
          text: "A curated overview of selected projects, design approaches and completed work. Add your portfolio PDF download link here."
        },
        {
          heading: "Enquiries",
          text: "For additional information or a specific resource, please contact the LuxSpace team through our Contact page."
        }
      ]}
    />
  );
}

export default Brochures;
