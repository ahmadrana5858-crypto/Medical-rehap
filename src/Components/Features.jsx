import React, { useState } from "react";
import "./Features.css";

const data = {
  patient: {
    title: "From first contact to follow-up",
    image: "/images/features1.png",
    side: "/images/features2.png",
    points: [
      "Securely store patient information",
      "Collect patient records automatically",
      "Send reminders through SMS & Email",
      "Patient feedback management",
    ],
  },

  appointment: {
    title: "Book in seconds. Relief starts now",
    image: "/images/features2.png",
    side: "/images/features3.png",
    points: [
      "Book appointments online",
      "Manage doctors schedule",
      "Automatic reminders",
      "Track attendance easily",
    ],
  },

  contact: {
    title: "All patient communications in one place",
    image: "/images/features3.png",
    side: "/images/features4.png",
    points: [
      "Incoming & outgoing calls",
      "Video consultation",
      "Chat with patients",
      "Notifications & Alerts",
    ],
  },

  online: {
    title: "Patients can book anytime",
    image: "/images/features4.png",
    side: "/images/features1.png",
    points: [
      "24/7 Appointment Booking",
      "Digital Records",
      "Easy Follow-up",
      "Doctor Availability",
    ],
  },
};

export default function Features() {
  const [active, setActive] = useState("patient");

  return (
    <section className="features">
      <h2>Help your medical practice grow with Ready Computing</h2>

      <div className="tabs">
        <button
          className={active === "patient" ? "active" : ""}
          onClick={() => setActive("patient")}
        >
          Patient Relationship
        </button>

        <button
          className={active === "appointment" ? "active" : ""}
          onClick={() => setActive("appointment")}
        >
          Appointment Scheduling
        </button>

        <button
          className={active === "contact" ? "active" : ""}
          onClick={() => setActive("contact")}
        >
          Contact Center
        </button>

        <button
          className={active === "online" ? "active" : ""}
          onClick={() => setActive("online")}
        >
          Online Appointments
        </button>
      </div>

      <div className="feature-content">
        <div className="left">
          <h3>{data[active].title}</h3>

          <ul>
            {data[active].points.map((item, index) => (
              <li key={index}>✔ {item}</li>
            ))}
          </ul>

          <div className="buttons">
            <button className="start">Start For Free</button>
            <button className="demo">Book Demo</button>
          </div>
        </div>

        <div className="right">
          <img
            src={data[active].image}
            className="main-img"
            alt="Main"
          />

          <img
            src={data[active].side}
            className="small-img"
            alt="Side"
          />
        </div>
      </div>
    </section>
  );
}