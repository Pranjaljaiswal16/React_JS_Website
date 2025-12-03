import "../Hero/Hero.css";
import HeroRight from "../../../public/hero-image.svg";
import { HiLocationMarker } from "react-icons/hi";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
      <section className="hero-wrapper">
        <div className="innerWidth paddings hero-container flexCenter">
          {/* Left Side */}
          <div className="hero-left flexColStart">
            <div className="orange-circle" />

            <div className="hero-title">
              <motion.h1
                initial={{ y: "2rem", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 2, type: "spring" }}
              >
                Discover <br />
                Most Suitable <br /> Property
              </motion.h1>
            </div>

            <div className="hero-description flexColStart">
              <span className="secondaryText">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugit,
                veritatis.
              </span>
              <span className="secondaryText">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas,
                quia.
              </span>
            </div>

            <div className="search-bar flexCenter">
              <HiLocationMarker color="var(--blue)" size={25} />

              <input type="text" />
              <button className="button">Search</button>
            </div>

            <div className="flexCenter stats">
              <div className="flexColCenter stat">
                <span>
                  <CountUp start={80000} end={90000} duration={4} />
                  <span>+</span>
                </span>
                <span className="secondart-text">Premium Products</span>
              </div>

              <div className="flexColCenter stat">
                <span>
                  <CountUp start={1900} end={2000} duration={4} />
                  <span>+</span>
                </span>
                <span className="secondart-text">Happy Customers</span>
              </div>

              <div className="flexColCenter stat">
                <span>
                  <CountUp end={28} duration={4} />
                  <span>+</span>
                </span>
                <span className="secondart-text">Award Winning</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="hero-right flexCenter">
            <motion.div
              initial={{ x: "7rem", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 2, type: "spring" }}
              className="img-container"
            >
              <img src={HeroRight} alt="" />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
