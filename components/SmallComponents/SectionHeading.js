import React from "react";

/** Section title: small eyebrow + heading (+ optional intro). No animation. */
const SectionHeading = ({ text, heading, sub, align = "center" }) => (
  <div className={`w-full flex flex-col ${align === "left" ? "items-start text-left" : "items-center text-center"}`}>
    {text ? <p className="eyebrow">{text}</p> : null}
    <h2 className="mt-2 text-[1.75rem] md:text-[2.2rem] font-display font-bold text-slate-900 leading-tight">{heading}</h2>
    {sub ? <p className="mt-3 max-w-2xl text-slate-600">{sub}</p> : null}
  </div>
);

export default SectionHeading;
