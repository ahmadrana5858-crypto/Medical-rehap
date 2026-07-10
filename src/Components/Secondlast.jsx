import React from "react";
import "./Secondlast.css";

function Secondlast() {
  return (
    <section className="partner-banner">

      <h2>Empower Clinics and Improve Patient Care</h2>

      <p className="description">
        Ready Computing helps hospitals, clinics and healthcare providers
        manage appointments, patient records, billing and communication
        from one powerful platform.
      </p>

      <div className="banner">

        <img
          src="/images/healthcare-banner.jpg"
          alt="Healthcare Banner"
        />

        <div className="tag tag1">
          ✔ Professional Reports & KPI
        </div>

        <div className="tag tag2">
          ✔ AI Powered Assistant
        </div>

        <div className="tag tag3">
          ✔ Patient Records
        </div>

        <div className="tag tag4">
          ✔ Contact Center
        </div>

      </div>

      <p className="bottom-text">
        Whether you're running a small clinic or a large hospital,
        Ready Computing provides everything you need to grow.
      </p>

      <div className="buttons">
        <button className="start-btn">
          START FOR FREE
        </button>

        <button className="demo-btn">
          BOOK A DEMO
        </button>
      </div>

    </section>
  );
}

export default Secondlast;