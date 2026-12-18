import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { websiteData, companyProfile } from "@/public/constantData";
import aboutImg from "../../public/Images/About/homeAbout.jpg";

const highlights = [
  "15 NB to 3000 NB fittings & flanges",
  "EN 10204 3.1 / 3.2 certificates",
  "Third Party Inspection (TPI)",
  "Fabrication as per drawing",
];

const AboutHome = () => (
  <section className="py-16 md:py-20">
    <div className="container-x grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
      <div className="relative">
        <div className="overflow-hidden rounded-2xl shadow-boxshadow">
          <Image
            src={aboutImg}
            alt="Maruti Steel Alloys stainless steel pipes, fittings and flanges"
            width={700}
            height={500}
            className="w-full h-full object-cover aspect-[4/3]"
          />
        </div>
        <div className="absolute -bottom-6 right-4 md:right-8 card px-5 py-4">
          <p className="font-display text-[1.8rem] font-bold text-brand leading-none">ISO</p>
          <p className="text-[0.8rem] text-slate-600 mt-1">9001 · 14001 · 45001</p>
        </div>
      </div>

      <div>
        <p className="eyebrow">About Us</p>
        <h1 className="mt-2 text-[1.9rem] md:text-[2.4rem] font-display font-bold leading-tight text-slate-900">
          {websiteData.name}
          <span className="block text-[1.05rem] md:text-[1.15rem] font-sans font-medium text-slate-500 mt-2">
            Pipes, Tubes, Fittings &amp; Flanges Manufacturer, Stockist &amp; Supplier in Mumbai, India
          </span>
        </h1>
        <p className="mt-5 text-slate-600 leading-relaxed">{companyProfile.intro}</p>
        <p className="mt-3 text-slate-600 leading-relaxed">{companyProfile.speciality}</p>
        <ul className="mt-6 grid sm:grid-cols-2 gap-3">
          {highlights.map((t) => (
            <li key={t} className="flex items-start gap-2 text-[0.95rem] text-slate-700">
              <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-brand">
                <FiCheck className="text-[0.8rem]" />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <Link href="/about" className="btn-primary mt-8">
          More About Us <FiArrowRight />
        </Link>
      </div>
    </div>
  </section>
);

export default AboutHome;
