
import { Routes, Route, Navigate } from "react-router-dom";

import AboutUs from "./AboutUs";
import CompanyProfile from "./CompanyProfile/CompanyProfile";
import Studio from "./Studio/Studio";
import Principles from "./Principles/Principles";
import Team from "./Team/Team";
import Awards from "./Awards/Awards";
import Press from "./Press/Press";
import Careers from "./Careers/Careers";
import LuxSpaceBook from "./LuxSpaceBook/LuxSpaceBook";
import Brochures from "./Brochures/Brochures";

function AboutRoutes() {
  return (
    <Routes>
      <Route path="AboutUs" element={<AboutUs />} />

      <Route path="company-profile" element={<CompanyProfile />} />
      <Route path="studio" element={<Studio />} />
      <Route path="our-principles" element={<Principles />} />
      <Route path="our-team" element={<Team />} />
      <Route path="awards" element={<Awards />} />
      <Route path="press" element={<Press />} />
      <Route path="careers" element={<Careers />} />
      <Route path="luxspace-book" element={<LuxSpaceBook />} />
      <Route path="brochure-downloads" element={<Brochures />} />

      <Route path="*" element={<Navigate to="/about" replace />} />
    </Routes>
  );
}

export default AboutRoutes;
