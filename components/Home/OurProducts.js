import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../SmallComponents/SectionHeading";

const productData = [
  { heading: "Pipes", desc: "Seamless, ERW, EFW & welded pipes from 1/8\" to 82\" NB, Sch 5 to XXS.", img: require("../../public/Images/OurProduct/stainless-steel-pipe-500x500.jpg"), link: "/product/pipe" },
  { heading: "Tubes", desc: "Seamless, U-tubes, heat exchanger, hydraulic & corrugated tubes.", img: require("../../public/Images/product/img7.jpeg"), link: "/product/tubes" },
  { heading: "Pipe Fittings", desc: "Buttweld, socket weld & threaded fittings from 15 NB to 3000 NB.", img: require("../../public/Images/OurProduct/img3.webp"), link: "/product/pipeFettings" },
  { heading: "Flanges", desc: "WNRF, SORF, blind, spectacle blind & big size flanges up to 72\" NB.", img: require("../../public/Images/OurProduct/img7.jpg"), link: "/product/flanges" },
  { heading: "Sheets & Plates", desc: "HR / CR sheets, plates, chequered & perforated sheets, coils & strips.", img: require("../../public/Images/product/sheetImg.webp"), link: "/product/SheetAndPlate" },
  { heading: "Fasteners", desc: "Bolts, nuts, studs, washers, anchors & rivets in SS and alloys.", img: require("../../public/Images/OurProduct/Fimg1.jpg"), link: "/product/fasteners" },
  { heading: "Dairy Fittings", desc: "Hygienic TC, SMS & DIN fittings, valves, spray balls & sight glasses.", img: require("../../public/Images/OurProduct/dairyImg.jpg"), link: "/product/dairyFetting" },
  { heading: "Valves & Gaskets", desc: "Ball, gate, globe, check valves and spiral wound / RTJ gaskets.", img: require("../../public/Images/product/valveImg.jpeg"), link: "/product/valves" },
];

const OurProducts = () => (
  <section className="py-16 md:py-20 bg-slate-50">
    <div className="container-x">
      <SectionHeading text="What We Supply" heading="Our Products" sub="Complete piping material from one source – stocked in Mumbai and supplied across India." />
      <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {productData.map((item) => (
          <li key={item.link}>
            <Link href={item.link} className="group card h-full flex flex-col overflow-hidden hover:border-accent hover:shadow-boxshadow transition-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={item.img}
                  alt={`${item.heading} - Maruti Steel Alloys`}
                  width={480}
                  height={360}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[1.1rem] font-display font-bold text-slate-900">{item.heading}</h3>
                <p className="mt-2 text-[0.9rem] text-slate-600 flex-1">{item.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[0.9rem] font-semibold text-brand">
                  View details <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Link href="/product" className="btn-outline">View All Products <FiArrowRight /></Link>
      </div>
    </div>
  </section>
);

export default OurProducts;
