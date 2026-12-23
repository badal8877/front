import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/home";
import Projects from "../pages/Projects/projects";
import About from "../pages/About/about";
import Stories from "../pages/Stories/stories";
import StoryDetails from "../pages/Stories/StoriesDetails/StoriesDetails"
import Contact from "../pages/Contact/contact";
import ProjectGallery from "../pages/Projects/ProjectGallery/projectGallery";
import ProjectDetails from "../pages/Projects/ProjectGallery/ProjectDetails";
import AboutRoutes from "../pages/About/AboutRoutes";
import PrivacyPolicy from "../pages/PrivacyPolicy/PrivacyPolicy";


function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/gallery" element={<ProjectGallery />} />
      <Route path="/projects/:projectId" element={<ProjectDetails />}/>
      <Route path="/about" element={<About />} />
      <Route path="/about/*" element={<AboutRoutes />} />
      <Route path="/stories" element={<Stories />} />
      <Route path="/stories/:slug"element={<StoryDetails />}/>
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
    </Routes>
  );
}

export default AppRoutes;