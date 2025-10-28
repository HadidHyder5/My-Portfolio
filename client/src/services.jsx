import React from 'react';
import './Services.css';

export default function Services() {
  const services = [
    {
      title: "Web Development",
      description: "Custom web applications using React, Node.js, and modern frameworks",
      icon: "🌐",
      features: ["Responsive Design", "API Integration", "Performance Optimization"]
    },
    {
      title: "Mobile App Development",
      description: "Cross-platform mobile applications for iOS and Android",
      icon: "📱",
      features: ["React Native", "UI/UX Design", "App Store Deployment"]
    },
    {
      title: "UI/UX Design",
      description: "User-centered design solutions that enhance user experience",
      icon: "🎨",
      features: ["Wireframing", "Prototyping", "User Testing"]
    }
  ];

  return (
    <div className="services-container">
      <h2>My Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <ul className="service-features">
              {service.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}