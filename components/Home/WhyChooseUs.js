import { FiAward, FiTool, FiTruck, FiTag, FiHeadphones, FiShield } from "react-icons/fi";
import SectionHeading from "../SmallComponents/SectionHeading";

const points = [
  { icon: <FiAward />, title: "Quality First", description: "Every stage, from raw material to dispatch, is checked for chemical and mechanical properties. No compromise in quality is our motto." },
  { icon: <FiShield />, title: "ISO, PED & CE Certified", description: "ISO 9001, 14001 & 45001 certified with PED and CE compliance. EN 10204 3.1 / 3.2 certificates with every supply." },
  { icon: <FiTool />, title: "Fabrication & Customisation", description: "Heat exchangers, puddle pipes, tanks and spools made to your drawing – up to 72\" NB and 30 m length." },
  { icon: <FiTruck />, title: "Ready Stock, Quick Delivery", description: "Large ready inventory in Mumbai and authorised dealership of leading mills means short lead times." },
  { icon: <FiTag />, title: "Competitive Prices", description: "Direct mill relationships and honest pricing – quality material at a reasonable rate." },
  { icon: <FiHeadphones />, title: "Immediate Response", description: "Quick quotations, technical support on grades and standards, and help with third-party inspection." },
];

const WhyChooseUs = () => (
  <section className="py-16 md:py-20">
    <div className="container-x">
      <SectionHeading text="Why Maruti Steel Alloys" heading="Why Choose Us" />
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {points.map((p) => (
          <div key={p.title} className="card p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand text-[1.3rem]">{p.icon}</div>
            <h3 className="mt-4 text-[1.1rem] font-display font-bold text-slate-900">{p.title}</h3>
            <p className="mt-2 text-[0.93rem] text-slate-600 leading-relaxed">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
