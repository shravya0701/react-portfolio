import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Job Application Tracker",
      description: "Built a real-time, responsive web app to track applications, interviews, and progress. Includes Firebase Auth, Firestore, and interactive dashboards.",
      tech: ["React", "Firebase", "TypeScript", "Bootstrap"],
      demo: "https://job-tracker-cadbc.web.app/",
      code: "https://github.com/shravya0701/Job-Tracker",
    },
    {
      title: "Resume Scanner",
      description: "Developed a tool that analyzes resumes against job descriptions, providing keyword insights, match scores, and suggestions with interactive charts.",
      tech: ["React", "FastAPI", "Python", "Bootstrap"],
      demo: "https://resume-scanner-nu.vercel.app",
      code: "https://github.com/shravya0701/Resume_Scanner",
    },
    {
      title: "Employee Manage Portal",
      description: "Developed the backend for a team-built employee management system, integrating XML data with MySQL using Node.js and Express.js and designed and implemented RESTful APIs for CRUD operations, leveraging xml2js for parsing and Multer for secure file uploads, handling over 100 employee records.",
      tech: ["Python", "SQL","JavaScript","REST API", "XML"],
      demo: "#",
      code: "https://github.com/shravya0701/Employee-Portal",
    },
  ];

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Projects</h2>
        <div className="row">
          {projects.map((project, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  <p>
                    {project.tech.map((t, i) => (
                      <span key={i} className="badge bg-dark me-1">{t}</span>
                    ))}
                  </p>
                  <div className="mt-auto">
                    <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm me-2">See Live</a>
                    <a href={project.code} target="_blank" rel="noreferrer" className="btn btn-outline-dark btn-sm">Source Code</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
