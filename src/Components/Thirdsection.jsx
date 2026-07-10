import React from "react";
import "./Thirdsection.css";

const services = [
  { icon: "🏥", title: "Clinics & Private Practices" },
  { icon: "🧪", title: "Diagnostic Labs & Medical Imaging" },
  { icon: "🐶", title: "Veterinary Clinics & Animal Hospitals" },
  { icon: "🦷", title: "Dental & Aesthetic Practices" },
  { icon: "👶", title: "Child Development Programs" },
  { icon: "💙", title: "Wellness & Coaching Services" },
  { icon: "👴", title: "Elder Care & Assisted Living" },
  { icon: "🏨", title: "Healthcare Organizations" },
];

const Thirdsection = () => {
  return (
    <section className="third-section">

      <div className="left-section">
        <h1>
          Ready Computing for Healthcare Built to Support Teams Like Yours
        </h1>

        <p>
          Our Hospital Management System helps hospitals, clinics and healthcare
          organizations manage patients, appointments, billing and medical
          records with ease.
        </p>

        <div className="buttons">
          <button className="start-btn">START FOR FREE</button>
          <button className="demo-btn">BOOK A DEMO</button>
        </div>
      </div>

      <div className="right-section">
        {services.map((item, index) => (
          <div className="card" key={index}>
            <div className="icon-box">{item.icon}</div>
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Thirdsection;