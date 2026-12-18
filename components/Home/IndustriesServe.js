import Image from "next/image";
import SectionHeading from "../SmallComponents/SectionHeading";
import { applicationIndustries, companyProfile, catalogImages } from "@/public/constantData";

const Data = [
  { heading: "Automobile Industries", img: require("../../public/Images/industries/img7.jpg") },
  { heading: "Petrochemical Industries", img: require("../../public/Images/industries/img4.jpeg") },
  { heading: "Chemical Industries", img: require("../../public/Images/industries/img6.jpg") },
  { heading: "Oil & Gas Industries", img: require("../../public/Images/industries/img3.jpg") },
  { heading: "Construction and Architecture", img: require("../../public/Images/industries/img1.jpg") },
  { heading: "Fertilizer Industries", img: require("../../public/Images/industries/img2.jpg") },
];

const IndustriesServe = () => (
  <section className="py-16 md:py-20">
    <div className="container-x">
      <SectionHeading text="Applications" heading="Industries We Serve" sub={companyProfile.industries} />
      <ul className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Data.map((item) => (
          <li key={item.heading} className="group relative overflow-hidden rounded-xl aspect-[4/3]">
            <Image src={item.img} alt={item.heading} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
            <h3 className="absolute bottom-0 left-0 right-0 p-4 text-white text-[1rem] md:text-[1.15rem] font-display font-semibold">{item.heading}</h3>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid lg:grid-cols-2 gap-8 items-center">
        <Image src={catalogImages.application} alt="Application industries served by Maruti Steel Alloys" width={1200} height={585} className="w-full h-auto rounded-xl" />
        <ul className="grid grid-cols-2 gap-2">
          {applicationIndustries.map((name) => (
            <li key={name} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[0.9rem] font-medium text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default IndustriesServe;
