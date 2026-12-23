
// import { useNavigate } from "react-router-dom";
// import "./aboutUs.css";

// import companyImg from "../../assets/projects/single-residential.png";
// import studioImg from "../../assets/projects/multi-residential.png";
// import principlesImg from "../../assets/projects/hospitality.jpeg";
// import teamImg from "../../assets/projects/commercial.png";
// import awardsImg from "../../assets/projects/education.png";
// import pressImg from "../../assets/projects/master-planning.jpg";
// import careersImg from "../../assets/projects/mixed-use.png";
// import bookImg from "../../assets/projects/legacy.png";
// import brochureImg from "../../assets/projects/view-all.png";

// const aboutItems = [
//   {
//     title: "Company Profile",
//     image: companyImg,
//     path: "/company-profile",
//   },
//   {
//     title: "Studio",
//     image: studioImg,
//     path: "/studio",
//   },
//   {
//     title: "Our Principles",
//     image: principlesImg,
//     path: "/our-principles",
//   },
//   {
//     title: "Team",
//     image: teamImg,
//     path: "/our-team",
//   },
//   {
//     title: "Awards",
//     image: awardsImg,
//     path: "/awards",
//   },
//   {
//     title: "Press",
//     image: pressImg,
//     path: "/press",
//   },
//   {
//     title: "Careers",
//     image: careersImg,
//     path: "/careers",
//   },
//   {
//     title: "LuxSpace Book",
//     image: bookImg,
//     path: "/luxspace-book",
//   },
//   {
//     title: "Brochure Downloads",
//     image: brochureImg,
//     path: "/brochure-downloads",
//   },
// ];

// function AboutUs() {
//   const navigate = useNavigate();

//   return (
//     <div className="about-us-page">

//       {/* About Introduction */}
//       <section className="about-us-intro">
//         <h1>About Us</h1>

//         <p>
//           LuxSpace is an architecture and design studio driven by
//           creativity, innovation and a commitment to excellence.
//           We bring together a dynamic team of architects and designers
//           who share a vision for creating meaningful spaces.

//           Through thoughtful design, careful documentation and
//           dedicated execution, we aim to deliver architectural
//           experiences that connect people, places and environments.
//           Our work reflects a commitment to quality, functionality
//           and timeless design.
//         </p>
//       </section>

//       {/* About Categories */}
//       <section className="about-us-grid">
//         {aboutItems.map((item, index) => (
//           <article
//             className="about-us-card"
//             key={index}
//             onClick={() => navigate(item.path)}
//           >
//             <h2>{item.title}</h2>

//             <div className="about-us-image-wrapper">
//               <img src={item.image} alt={item.title} />

//               <div className="about-us-image-overlay">
//                 <span>Explore More ↗</span>
//               </div>
//             </div>
//           </article>
//         ))}
//       </section>

//     </div>
//   );
// }

// export default AboutUs;


import { useNavigate } from "react-router-dom";
import "./aboutUs.css";

import companyImg from "../../assets/projects/single-residential.png";
import studioImg from "../../assets/projects/multi-residential.png";
import principlesImg from "../../assets/projects/hospitality.jpeg";
import teamImg from "../../assets/projects/commercial.png";
import awardsImg from "../../assets/projects/education.png";
import pressImg from "../../assets/projects/master-planning.jpg";
import careersImg from "../../assets/projects/mixed-use.png";
import bookImg from "../../assets/projects/legacy.png";
import brochureImg from "../../assets/projects/view-all.png";

const aboutItems = [
  {
    title: "Company Profile",
    image: companyImg,
    path: "/about/company-profile",
  },
  {
    title: "Studio",
    image: studioImg,
    path: "/about/studio",
  },
  {
    title: "Our Principles",
    image: principlesImg,
    path: "/about/our-principles",
  },
  {
    title: "Team",
    image: teamImg,
    path: "/about/our-team",
  },
  {
    title: "Awards",
    image: awardsImg,
    path: "/about/awards",
  },
  {
    title: "Press",
    image: pressImg,
    path: "/about/press",
  },
  {
    title: "Careers",
    image: careersImg,
    path: "/about/careers",
  },
  {
    title: "LuxSpace Book",
    image: bookImg,
    path: "/about/luxspace-book",
  },
  {
    title: "Brochure Downloads",
    image: brochureImg,
    path: "/about/brochure-downloads",
  },
];

function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-us-page">

      {/* About Introduction */}
      <section className="about-us-intro">
        <h1>About Us</h1>

        <p>
          LuxSpace is an architecture and design studio driven by
          creativity, innovation and a commitment to excellence.
          We bring together a dynamic team of architects and designers
          who share a vision for creating meaningful spaces.

          Through thoughtful design, careful documentation and
          dedicated execution, we aim to deliver architectural
          experiences that connect people, places and environments.
          Our work reflects a commitment to quality, functionality
          and timeless design.
        </p>
      </section>

      {/* About Categories */}
      <section className="about-us-grid">
        {aboutItems.map((item, index) => (
          <article
            className="about-us-card"
            key={index}
            onClick={() => navigate(item.path)}
            role="link"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate(item.path);
              }
            }}
          >
            <h2>{item.title}</h2>

            <div className="about-us-image-wrapper">
              <img src={item.image} alt={item.title} />

              <div className="about-us-image-overlay">
                <span>Explore More ↗</span>
              </div>
            </div>
          </article>
        ))}
      </section>

    </div>
  );
}

export default AboutUs;
