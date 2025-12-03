import "./Residencies.css";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import data from "../../utils/slider.json";
import { sliderSettings } from "../../utils/common";

const Residencies = () => {
  return (
    <>
      <section className="r-wrapper">
        <div className="paddings innerWidth r-container">
          <div className="rhead flexColStart">
            <span className="orangeText">Best Choices</span>
            <span className="secondaryText">Popular Residencies</span>
          </div>

          <Swiper {...sliderSettings}>
            <SliderButtons />
            {data.map((card, index) => {
              return (
                <SwiperSlide key={index}>
                  <div className="flexColCenter r-card">
                    <img src={card.image} alt="Home" />

                    <span className="secondaryText r-price">
                      <span>$</span>
                      <span style={{ color: "orange" }}>{card.price}</span>
                    </span>

                    <span className="primaryText">{card.name}</span>
                    <span className="secondaryText">{card.detail}</span>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </section>
    </>
  );
};

export default Residencies;

const SliderButtons = () => {
  const swiper = useSwiper();
  return (
    <div className="flexCenter r-buttons ">
      <button onClick={() => swiper.slidePrev()}>&lt;</button>
      <button onClick={() => swiper.slideNext()}>&gt;</button>
    </div>
  );
};
