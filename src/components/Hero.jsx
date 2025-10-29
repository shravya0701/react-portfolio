import React from "react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="d-flex align-items-center min-vh-100 bg-light"
    >
      <div className="container text-start">
        {/* Greeting */}
        <h2 className="fw-bold mb-3">
          Hello! <span role="img" aria-label="wave">👋</span>
        </h2>

        {/* Name */}
        <h1 className="display-3 fw-bold">
          <span className="text-dark">I&apos;m</span>{" "}
          <span className="text-primary">Shravya Mandala</span>
        </h1>

        {/* Subtitle */}
        <h4>Full Stack Developer</h4>
        <p className="lead mt-3">Designing, building, and deploying modern web applications</p>

        {/* Buttons */}
        <div className="mt-4">
          <a
            href="#projects"
            className="btn btn-outline-dark btn-lg me-3"
          >
            View Projects
          </a>
          <a
            href="/Shravya Mandala_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
