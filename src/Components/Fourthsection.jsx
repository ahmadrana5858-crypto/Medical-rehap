import React from "react";
import "./Fourthsection.css";

const Fourthsection = () => {

const awards = [
  {
    img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    title: "Best Hospital Software",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png",
    title: "Top Healthcare Solution",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/3176/3176292.png",
    title: "Best Patient Management",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/2910/2910768.png",
    title: "Secure Medical Records",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/3135/3135789.png",
    title: "Trusted By Hospitals",
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
    title: "Innovation Award",
  },
];

return (
<section className="fourth-section">

<h2>
Trusted by <span>500+</span> Hospitals & Healthcare
Organizations
</h2>

<div className="award-container">

{awards.map((item,index)=>(
<div className="award-card" key={index}>

<img src={item.img} alt="" />

<h3>{item.title}</h3>

</div>
))}

</div>

<button className="learn-btn">
Learn More
</button>

</section>

);

};

export default Fourthsection;