import React from 'react';
import './About.css';

export default function About() {
  const resumeUrl = '/resume.pdf'; // Make sure to add your resume.pdf to public folder

  return (
    <div className="about-container">
      <div className="about-content">
        <h2>About Me</h2>
        <div className="profile-section">
          <div className="profile-image">
            <div className="profile-pic placeholder">
              Your Photo
            </div>
          </div>
          <div className="profile-info">
            <p className="legal-name">John Doe</p> {/* Replace with your name */}
            <p className="bio">
              I am a passionate web developer with expertise in modern JavaScript frameworks, 
              particularly React and Node.js. With a strong foundation in computer science and 
              hands-on experience in building responsive web applications, I strive to create 
              efficient and user-friendly digital solutions. I enjoy solving complex problems 
              and continuously learning new technologies to enhance my skill set.
            </p>
            <div className="resume-download">
              <a 
                href={resumeUrl} 
                download="John_Doe_Resume.pdf"
                className="resume-button"
              >
                Download My Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}