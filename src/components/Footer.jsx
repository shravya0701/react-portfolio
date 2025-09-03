import React from "react";

const Footer = () => {
  return (
    <footer className="py-4 bg-dark text-white text-center">
      <div className="container">
        <p className="mb-0">
          © {new Date().getFullYear()} Shravya Mandala | Built with React & Bootstrap
        </p>
      </div>
    </footer>
  );
};

export default Footer;
