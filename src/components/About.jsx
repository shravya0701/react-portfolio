import React from "react";

const About = () => {
  return (
    <section id="about" className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">About Me</h2>
        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img 
              src="/heroImage.png" 
              alt="Shravya Mandala" 
              className="img-fluid rounded-circle shadow-sm" 
              style={{ maxWidth: "200px" }}
            />
          </div>

          {/* Text Content */}
          <div className="col-md-8">
            <p className="lead">
              Hi, I’m <strong>Shravya Mandala</strong>, a Software Engineer 
              with a background in <em>Computer Science (M.S. at YSU)</em>. 
              I enjoy building interactive web applications, working with data, 
              and creating meaningful user experiences.
            </p>
            <p>
              My skills span frontend (React, Bootstrap, TypeScript), 
              backend (Python, Nodejs), and databases (SQL, Firestore).
              I also enjoy UI/UX design and problem-solving challenges.
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-5">
          <h4 className="fw-bold">Skills</h4>
          <ul className="list-inline">
            <li className="list-inline-item badge bg-primary m-1">React</li>
            <li className="list-inline-item badge bg-secondary m-1">TypeScript</li>
            <li className="list-inline-item badge bg-success m-1">Nodejs</li>
            <li className="list-inline-item badge bg-danger m-1">Python</li>
            <li className="list-inline-item badge bg-warning text-dark m-1">SQL</li>
            <li className="list-inline-item badge bg-info text-dark m-1">UI/UX</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
