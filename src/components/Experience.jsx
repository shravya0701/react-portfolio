import React from "react";

const Experience = () => {
  const experiences = [
    {
      role: "Full-Stack Developer",
      company: "inTune Systems Inc",
      period: "May 2025 – Present",
      description: [
        "Developed and deployed full-stack web applications using Core Java, Spring Boot, React, and Node.js, improving system scalability and reducing page latency by 40%.",
        "Implemented frontend UIs with HTML5, CSS3, and TypeScript, achieving pixel-perfect responsiveness across browsers and devices",
        "Designed and optimized relational database schemas in MySQL and Oracle, implementing stored procedures and joins to enhance query performance by 30%.",
      ],
    },
    {
      role: "Volunteer",
      company: "Youngstown State University",
      period: "2023 – 2025",
      description: [
        "Supported university events and campus recruiting initiatives.",
        "Collaborated with teams to organize student engagement activities.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Qentelli",
      period: "2020 – 2023",
      description: [
        "Developed dynamic dashboards in React.js, improving UI responsiveness by 40% across mobile and desktop.",
        "Collaborated with backend teams to integrate RESTful APIs, ensuring seamless data exchange and optimized workflows.",
        "Implemented role-based access control with MySQL, enabling efficient test environments and improving QA productivity by 10%.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Experience</h2>
        <div className="row">
          {experiences.map((exp, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{exp.role}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">
                    {exp.company} | {exp.period}
                  </h6>
                  <ul>
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
