 import React from "react";
import "./Fifthsection.css";

const Sixthsection = () => {
  return (
    <section className="sixth-section">

      <div className="section-heading">
        <p>READY COMPUTING PARTNER</p>

        <h1>Ready for a Checkup?</h1>

        <span>
          Ready Computing delivers complete healthcare software solutions to
          hospitals, clinics and healthcare organizations. Boost productivity,
          improve patient care and simplify your daily operations.
        </span>
      </div>

      <div className="partner-box">

        <div className="partner-image">

          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
            alt="Partner"
          />

        </div>

        <div className="partner-content">

          <h2>Why Choose Ready Computing?</h2>

          <div className="points">

            <div>✔ Fast Software Implementation</div>
            <div>✔ Affordable Pricing Plans</div>
            <div>✔ Staff Training & Support</div>
            <div>✔ Customized Hospital Solutions</div>

          </div>

          <div className="partner-buttons">

            <button className="start-btn">
              Start For Free
            </button>

            <button className="demo-btn">
              Book Demo
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Sixthsection;