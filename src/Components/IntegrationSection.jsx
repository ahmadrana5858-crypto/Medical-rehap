import React from "react";
import "./IntegrationSection.css";

export default function IntegrationSection() {
  return (
    <section className="integration">

      <h2>Powerful integrations to keep your practice healthy</h2>

      <div className="integration-content">

        <div className="logos">

          <div className="logo-box">
            <img src="/images/zoho.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/pipedrive.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/mailchimp.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/hubspot.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/zoom.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/slack.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/monday.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/clickup.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/asana.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/wix.png" alt="" />
          </div>

          <div className="logo-box">
            <img src="/images/zapier.png" alt="" />
          </div>

          <div className="logo-box more">
            +550
          </div>

        </div>

        <div className="info">

          <h3>
            Connect to payment systems, telephony providers,
            and more through 550+ integrations and a robust REST API
          </h3>

          <ul>
            <li>✔ SMS, chat & call services: Talk to patients anywhere</li>
            <li>✔ Payment systems: Handle copays and billing effortlessly</li>
            <li>✔ Chatbots for patient self-service</li>
            <li>✔ Custom integrations from partners</li>
          </ul>

          <div className="btns">
            <button className="green">START FOR FREE</button>
            <button className="gray">BOOK A DEMO</button>
          </div>

        </div>

      </div>

    </section>
  );
}