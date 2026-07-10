import React from "react";
import "./PartnersSection.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const partners = [
  {
    company: "Intreface",
    image: "/images/partner1.jpg",
    title: "Manage bookings and view full patient records in a single Healthcare solution",
  },
  {
    company: "Webee Group",
    image: "/images/partner2.jpg",
    title: "Customer Support Centre for Healthcare Provider - HIPAA Compliant",
  },
  {
    company: "AdvisorNest",
    image: "/images/partner3.jpg",
    title: "Healthcare Tailored CRM's",
  },
  {
    company: "Visionary",
    image: "/images/partner4.jpg",
    title: "Simplify, organize and improve the quality of healthcare",
  },
];

export default function PartnersSection() {
  return (
    <section className="partners">

      <h2>
        Our partners already deliver healthier workflows with Ready Computing
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation={true}
        spaceBetween={25}
        slidesPerView={3}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 3,
          },
        }}
      >
        {partners.map((item, index) => (
          <SwiperSlide key={index}>

            <div className="partner-card">

              <div className="company">
                {item.company}
              </div>

              <img src={item.image} alt="" />

              <h3>{item.title}</h3>

              <button className="arrow">
                →
              </button>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>

      <div className="partner-buttons">

        <button className="green-btn">
          START FOR FREE
        </button>

        <button className="gray-btn">
          BOOK A DEMO
        </button>

      </div>

    </section>
  );
}