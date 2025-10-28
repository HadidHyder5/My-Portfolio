import React from 'react';
import './Education.css';

export default function Education() {
  const qualifications = [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      duration: "September 2019 - May 2023",
      details: "Specialized in Web Development and Software Engineering. GPA: 3.8/4.0",
      achievements: ["Dean's List 2020-2023", "Computer Science Scholarship Award"]
    },
    {
      id: 2,
      degree: "Web Development Bootcamp",
      institution: "Code Academy",
      duration: "June 2022 - August 2022",
      details: "Full-stack web development with MERN stack (MongoDB, Express, React, Node.js)",
      achievements: ["Graduated with Honors", "Final Project Excellence Award"]
    },
    {
      id: 3,
      degree: "High School Diploma",
      institution: "Central High School",
      duration: "September 2015 - June 2019",
      details: "Mathematics and Science Stream with focus on Computer Programming",
      achievements: ["Valedictorian", "Computer Science Award"]
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "React Developer Certification",
      issuer: "Meta",
      year: "2023",
      credential: "Credential ID: REACT2023XYZ"
    },
    {
      id: 2,
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      year: "2022",
      credential: "Credential ID: JSALGOS2022ABC"
    },
    {
      id: 3,
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2023",
      credential: "Credential ID: AWSCP2023DEF"
    }
  ];

  return (
    <div className="education-container">
      <h2>Education & Qualifications</h2>
      
      <section className="education-section">
        <h3>Academic Background</h3>
        <div className="qualifications-list">
          {qualifications.map(qual => (
            <div key={qual.id} className="qualification-item">
              <div className="qualification-header">
                <h4>{qual.degree}</h4>
                <span className="duration">{qual.duration}</span>
              </div>
              <p className="institution">{qual.institution}</p>
              <p className="details">{qual.details}</p>
              <div className="achievements">
                <strong>Achievements:</strong>
                <ul>
                  {qual.achievements.map((achievement, idx) => (
                    <li key={idx}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="certifications-section">
        <h3>Professional Certifications</h3>
        <div className="certifications-list">
          {certifications.map(cert => (
            <div key={cert.id} className="certification-item">
              <div className="certification-header">
                <h4>{cert.name}</h4>
                <span className="cert-year">{cert.year}</span>
              </div>
              <p className="cert-issuer">Issued by: {cert.issuer}</p>
              <p className="cert-credential">{cert.credential}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}