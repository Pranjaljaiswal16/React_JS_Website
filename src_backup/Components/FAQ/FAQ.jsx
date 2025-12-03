import "./FAQ.css";

import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";

import "react-accessible-accordion/dist/fancy-example.css";

import { MdOutlineArrowDropDown } from "react-icons/md";
import data from "../../utils/accordion";
import { useState } from "react";
const FAQ = () => {
  return (
    <>
      <section className="faq-wrapper">
        <div className="paddings innerWidth flexCenter faq-container">
          {/* left-Side */}

          <div className="faq-left">
            <div className="img-container">
              <img src="public/value.svg" alt="" />
            </div>
          </div>

          {/* Right side */}

          <div className="flexColStart faq-right">
            <span className="orangeText">Our Value</span>
            <span className="primaryText">Value We Give to You</span>
            <span className="secondaryText">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
              voluptatem debitis optio.
            </span>

            <Accordion
              className="accordion"
              allowMultipleExpanded={false}
              preExpanded={[0]}
            >
              {data.map((item, i) => {
                const [className, setClassName] = useState(null);

                return (
                  <AccordionItem
                    className={`accordianitem ${className}`}
                    key={i}
                    uuid={i}
                  >
                    <AccordionItemHeading className="accordionHeading">
                      <AccordionItemButton className="accordianButton flexCenter">
                        <AccordionItemState>
                          {({ expanded }) =>
                            expanded
                              ? setClassName("expanded")
                              : setClassName("collapsed")
                          }
                        </AccordionItemState>

                        <div className="flexCenter icon">{item.icon}</div>
                        <span className="primaryText">{item.heading}</span>
                        <div className="flexCenter icon">
                          <MdOutlineArrowDropDown size={20} />
                        </div>
                      </AccordionItemButton>
                    </AccordionItemHeading>

                    <AccordionItemPanel>
                      <p className="secondaryText">{item.detail}</p>
                    </AccordionItemPanel>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
