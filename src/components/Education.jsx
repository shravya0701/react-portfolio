import React from "react";

const Education = () => {
  return (
    <section id="education" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Education</h2>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="fw-bold">Youngstown State University</h5>
                <p className="mb-1">Master of Science in Computer Science</p>
                <p className="text-muted">Graduated: May-2025</p>
                <p>Focused on Data Science & ML (Python), Server-Side Development, Advanced SQL, Cloud Computing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
