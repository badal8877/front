
import AboutDetail from "../AboutDetail";
import pressImage from "../../../assets/projects/master-planning.jpg";

function Press() {
  return (
    <AboutDetail
      eyebrow="News and Media"
      title="Press"
      description="Explore news, publications, media coverage and updates from LuxSpace. This section brings together stories about our projects, ideas and studio activities."
      image={pressImage}
      sections={[
        {
          heading: "News",
          text: "Discover updates about our latest projects, studio developments and activities."
        },
        {
          heading: "Publications",
          text: "Explore articles, features and editorial content related to our design approach and architectural work."
        },
        {
          heading: "Media Enquiries",
          text: "For press enquiries, interviews, project information or media-related requests, please contact our studio through the Contact page."
        }
      ]}
    />
  );
}

export default Press;
