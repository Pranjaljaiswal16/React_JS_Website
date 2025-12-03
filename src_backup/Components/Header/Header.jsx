import { BiMenuAltRight } from "react-icons/bi";
import Logo from "../../../public/logo.svg";
import "../Header/Header.css";
import { useState } from "react";
import OutsideClickHandler from "react-outside-click-handler";

const Header = () => {
  const [MenuOpened, setMenuOpened] = useState(false);

  const getMenuStyle = (MenuOpened) => {
    if (document.documentElement.clientWidth <= 800) {
      return { right: !MenuOpened && "-100%" };
    }
  };

  return (
    <>
      <section className="h-wrapper">
        <div className="h-container flexCenter paddings innerWidth">
          <img src={Logo} alt="Logo" width={100} />

          <OutsideClickHandler onOutsideClick={() => setMenuOpened(false)}>
            <div className="h-menu flexCenter" style={getMenuStyle(MenuOpened)}>
              <a href="">Residencies</a>
              <a href="">Our Value</a>
              <a href="">Contact Us</a>
              <a href="">Get Started</a>

              <button className="button">
                <a href="">Contact</a>
              </button>
            </div>
          </OutsideClickHandler>

          <div className="menu-icon">
            <BiMenuAltRight
              size={30}
              onClick={() => setMenuOpened(!MenuOpened)}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
