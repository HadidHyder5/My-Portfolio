import React from 'react';
import './Project.css';

export default function Project() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      image: "/project1.jpg", // Add images to public folder
      description: "A full-stack e-commerce platform built with React and Node.js",
      role: "Full Stack Developer",
      outcome: "Successfully deployed with user authentication and payment processing",
      technologies: ["React", "Node.js", "MongoDB", "Stripe API"]
    },
    {
      id: 2,
      title: "Task Management App",
      image: "/project2.jpg",
      description: "A collaborative task management application with real-time updates",
      role: "Frontend Developer",
      outcome: "Improved team productivity by 30% through better task organization",
      technologies: ["React", "Firebase", "Material-UI"]
    },
    {
      id: 3,
      title: "Weather Dashboard",
      image: "/project3.jpg",
      description: "Real-time weather forecasting application with interactive maps",
      role: "UI/UX Developer",
      outcome: "Received positive user feedback for intuitive design and accurate data",
      technologies: ["JavaScript", "Chart.js", "Weather API"]
    }
  ];

  return (
    <div className="projects-container">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              {project.image ? (
                <img src={project.image} alt={project.title} />
              ) : (
                <div className="image-placeholder">Project Image</div>
              )}
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-details">
                <p><strong>My Role:</strong> {project.role}</p>
                <p><strong>Outcome:</strong> {project.outcome}</p>
                <div className="technologies">
                  <strong>Technologies:</strong>
                  <div className="tech-tags">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}