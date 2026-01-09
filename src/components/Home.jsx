import React, { useState, useEffect } from "react";
import "./components.css";
import uzum from "../assets/uzum.jpg";
import protin from "../assets/protien.jpg";
import garri from "../assets/garri.jpg";
import teddy from "../assets/teddy.png";
import like from "../assets/like.png";
import kurtka from "../assets/kurtka.png";
import tree from "../assets/tree.png";

const Home = () => {
  const images = [
    uzum,
    protin,
    garri
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000); 

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    
    <div className="box">

      <div className="slider-container">
        <div
          className="slider-inner"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, index) => (
            <img key={index} src={img} alt="slide" className="slider-image" />
          ))}
        </div>

        <button
          className="btn prev"
          onClick={() =>
            setCurrent(current === 0 ? images.length - 1 : current - 1)
          }
        >
          <i class="fa-light fa-angle-left left"></i>
        </button>

        <button
          className="btn next"
          onClick={() =>
            setCurrent((current + 1) % images.length)
          }
        >
          <i class="fa-light fa-angle-right left"></i>
        </button>
      </div>

      <div className="tag">

        <div class="wrapper">

          <div class="item">
            <img src={teddy} alt="icon" />
            <div class="text">Onalar va bolalar uchun</div>
          </div>

          <div class="item">
            <img src={like} alt="icon" />
            <div class="text">Arzon narxlar kafolati</div>
          </div>

          <div class="item">
            <img src={kurtka} alt="icon" />
            <div class="text">Zamonaviy bozor</div>
          </div>

          <div class="item">
            <img src={tree} alt="icon" />
            <div class="text">Yangi yil</div>
          </div>
          
      </div>

      </div>

    </div>

  );

};

export default Home;
