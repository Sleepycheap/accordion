import { useState } from "react";
import "./index.css";

const faqs = [
  {
    title: "Where are these chairs assembled?",
    text: "Lorem ipsom dolor sit amet consectetur, adipiscing elit. Located in the Swiss Alps and only visible if you believe.",
  },
  {
    title: "How long do I have to return my chair?",
    text: "Unless otherwise specificed, all items have a 30 day return policy",
  },
  {
    title: "Do you ship to countries outside the EU?",
    text: "We ship worldwide",
  },
];

export default function App() {
  return (
    <div>
      <Accordion data={faqs} />
    </div>
  );
}

function Accordion({ data }) {
  return (
    <div className="accordion">
      {data.map((el, i) => (
        <AccordionItem title={el.title} text={el.text} num={i} key={el.title} />
      ))}
    </div>
  );
}

function AccordionItem({ num, title, text }) {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle something
  function handleToggle() {
    setIsOpen((isOpen) => !isOpen);
  }

  return (
    // You can make the entire div clickable
    <div className={`item ${isOpen ? "open" : ""}`} onClick={handleToggle}>
      <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title">{title}</p>
      <p className="icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="content-box">{text}</div>}
    </div>
  );
}
