import { useState } from "react";
import { FaArrowRight, FaPlus, FaMinus } from "react-icons/fa";
import "./FAQ.css";
import faq from "../../data/faq";

function FAQ() {
  const [active, setActive] = useState(0);

  const toggle = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section className="faq">

      <div className="faq-left">

        <h2>FAQ</h2>

        <button className="faq-btn">
          Ask a Question
          <FaArrowRight />
        </button>

      </div>

      <div className="faq-right">

        {faq.map((item) => (

          <div className="faq-item" key={item.id}>

            <div
              className="faq-question"
              onClick={() => toggle(item.id)}
            >

              <h4>{item.question}</h4>

              {active === item.id ? (
                <FaMinus />
              ) : (
                <FaPlus />
              )}

            </div>

            {active === item.id && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default FAQ;