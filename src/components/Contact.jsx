import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-5 bg-white text-center">
      <div className="container">
        <h2 className="fw-bold mb-4">Get In Touch</h2>
        <p className="lead mb-4">
          I’m currently seeking full-time opportunities. Whether you have a
          project idea or just want to connect, feel free to reach out!
        </p>
        <a href="mailto:shravya.mandala01@gmail.com" className="btn btn-dark btn-lg mb-3" >
          Say Hello
        </a>
        <div>
          <a href="https://github.com/shravya0701" target="_blank" rel="noreferrer" className="me-3">
            <i className="fab fa-github fa-2x" style={{ color: "black" }}></i>
          </a>
          <a href="https://www.linkedin.com/in/shravyareddy07" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin fa-2x" style={{ color: "black" }}></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
