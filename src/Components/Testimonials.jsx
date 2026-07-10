import React from "react";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="testimonials">

      <h2>See how Ready Computing helps deliver better patient care</h2>

      <div className="testimonial-container">

        <div className="card">

          <h3>REHABTURK</h3>

          <p>
            "An all-in-one platform with a user-friendly interface.
            Highly customizable, affordable and integration-friendly."
          </p>

          <div className="profile">
            <img src="/images/features1.png" alt="" />

            <div>
              <h4>Abdulkarim Marstawi</h4>
              <span>
                Founder/CEO, Rehabtürk Healthcare Providers' Network
              </span>
            </div>
          </div>

        </div>

        <div className="card">

          <h3>Pediatric Therapy Services</h3>

          <p>
            "Our team loves the access the mobile app provides to
            communications with administration, among teams and with
            patients. A must-have tool."
          </p>

          <div className="profile">
            <img src="/images/features2.png" alt="" />

            <div>
              <h4>Amee Cohen</h4>
              <span>Amee Cohen and Associates</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}