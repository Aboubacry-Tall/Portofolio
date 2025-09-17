import "../css/Projects.css";
import { Code, Database, Globe, Smartphone, Shield, Users } from "lucide-react";

export default function Project({ project, reverse }) {
  // Define skills for each project with their corresponding icons
  const getProjectSkills = (projectId) => {
    const skillsMap = {
      1: [
        { name: "React", icon: Code },
        { name: "Node.js", icon: Database },
        { name: "API", icon: Globe },
        { name: "Security", icon: Shield }
      ],
      2: [
        { name: "React", icon: Code },
        { name: "IoT", icon: Smartphone },
        { name: "API", icon: Globe },
        { name: "Mobile", icon: Smartphone }
      ],
      3: [
        { name: "AI/ML", icon: Code },
        { name: "React", icon: Code },
        { name: "Analytics", icon: Database },
        { name: "API", icon: Globe }
      ],
      4: [
        { name: "React", icon: Code },
        { name: "Community", icon: Users },
        { name: "API", icon: Globe },
        { name: "Mobile", icon: Smartphone }
      ],
      5: [
        { name: "React", icon: Code },
        { name: "E-commerce", icon: Globe },
        { name: "Mobile", icon: Smartphone },
        { name: "API", icon: Globe }
      ]
    };
    return skillsMap[projectId] || [];
  };

  const projectSkills = getProjectSkills(project.id);

  return (
    <div className={`project-card ${reverse ? "reverse" : ""}`}>
      <div className="project-content">
        <div className="project-label">
          <span className="label-number">
            {project.id < 10 ? `0${project.id}` : project.id}
          </span>
        </div>
        <h2 className="project-title">{project.title}</h2>
        <p className="project-description">{project.description}</p>
        
        {/* Skills Buttons */}
        <div className="project-skills">
          {projectSkills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <span key={index} className="skill-button">
                <IconComponent size={16} />
                {skill.name}
              </span>
            );
          })}
        </div>
        
        <a className="view-project-btn" href={project.url} target="_blank">View project</a>
      </div>
      <div className="project-image-container">
        <img src={project.image} alt={project.title} className="project-image" />
      </div>
    </div>
  );
}
