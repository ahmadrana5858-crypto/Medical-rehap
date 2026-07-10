import React from "react";
import "./Herosection.css";

const Herosection = () => {
  return (
    <section className="hero">

      <div className="hero-left">

        <h5 className="hero-tag">
  WELCOME TO READY COMPUTING
</h5>

        <h1>
          Advanced Hospital <br />
          Management <span>System</span>
        </h1>

        <p>
          Simplify patient records, appointments, billing and healthcare
          management with our secure and modern Hospital Management System.
        </p>

        <div className="hero-features">

          <div className="feature">
            ✔ Online Appointment Management
          </div>

          <div className="feature">
            ✔ Secure Patient Records
          </div>

          <div className="feature">
            ✔ Doctor & Staff Management
          </div>

        </div>

        <div className="hero-btns">

          <button className="btn1">
            Get Started
          </button>

          <button className="btn2">
            Book Demo
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
src="https://images.pexels.com/photos/6129688/pexels-photo-6129688.jpeg"
alt="Doctors"
/>

      </div>

    </section>
  );
};

export default Herosection;