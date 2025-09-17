import Project from "./Project";
import "../css/Projects.css";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "FEMA: Disaster Preparedness and Recovery",
      description: "CContributed to the development of FEMA's official web page,"
                   + "which helps users prepare for, respond to, and recover from disasters."
                   + "The app provides real-time weather alerts, emergency tips, and access to disaster recovery centers.",
      image: "image/Fema.png",
      url: "https://www.fema.gov/",
    },
    {
      id: 2,
      title: "Bartesian: The World’s Top-Selling Cocktail System",
      description: "Developed the web companion app for Bartesian, the award-winning cocktail maker that allows users to create premium cocktails at home. The app enhances the user experience by providing recipe suggestions, smart device connectivity, and automated cocktail customization based on user preferences.",
      image: "image/Bartesian.png",
      url: "https://bartesian.com/",
    },
    {
      id: 3,
      title: "WildTrackAI: Protecting Endangered Species",
      description: "Engineered the web platform for WildTrackAI, enabling real-time tracking and monitoring of endangered species through footprint analysis. The app leverages AI and advanced analytics to help conservationists protect wildlife across the globe",
      image: "image/WildTrackAI.png",
      url: "https://www.wildtrack.org/",
    },
    {
      id: 4,
      title: "Surrogacy Together: Building Families through Connection",
      description: "I collaborated on the development of the Surrogacy Together app, a platform dedicated to helping families navigate the surrogacy process. The app connects intended parents, surrogates, and experts, providing a community and resources to support their journeys.",
      image: "image/Surrogacy.png",
      url: "https://thebiggestask.com/",
    },
    {
      id: 5,
      title: "AfricanOneStop: Your Gateway to African Products and Services",
      description: "I contributed to the development of AfricanOneStop, a web platform designed to connect users with a wide range of African products, services, and businesses. The app offers an easy-to-use interface and a seamless shopping experience for users across the continent and beyond. Available on both Android and iOS, it brings African commerce to the global stage.",
      image: "image/AfricanOneStop.png",
      url: "https://africaonestop.com/",
    },
  ];

  return (
    <section className="projects-section">
      <div className="project-list">
        {projects.map((project, index) => (
          <Project
            key={project.id}
            project={project}
            reverse={index % 2 === 0} // reverse layout for odd projects
          />
        ))}
      </div>
    </section>
  );
}
