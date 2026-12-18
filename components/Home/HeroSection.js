import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiDownload } from "react-icons/fi";
import { CATALOGUE_PDF, catalogImages } from "@/public/constantData";
import heroBg from "../../public/Images/HomeImg/pipeimg.jpg";

const stats = [
  { value: "15–3000 NB", label: "Fittings & flanges" },
  { value: "72\" NB", label: "Max flange size" },
  { value: "3.1 / 3.2", label: "EN 10204 certificates" },
  { value: "Since 2015", label: "Mumbai, India" },
];

const points = [
  "SS, CS, Alloy Steel, Duplex & Nickel Alloys",
  "Third-party inspection on request",
  "Fabrication as per your drawing",
];

const HeroSection = () => (
  <section className="relative isolate overflow-hidden bg-navy">
    <Image
      src={heroBg}
      alt=""
      aria-hidden="true"
      fill
      priority
      sizes="100vw"
      className="-z-10 object-cover opacity-25"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/95 to-navy/60" />

    <div className="container-x grid lg:grid-cols-2 gap-10 items-center py-14 md:py-20">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.8rem] text-slate-200">
          <span className="h-2 w-2 rounded-full bg-accent" /> ISO 9001:2015 Certified Company
        </p>
        <h2 className="mt-5 font-display font-extrabold text-white text-[2.2rem] leading-[1.1] md:text-[3.2rem]">
          Pipes, Fittings &amp; Flanges
          <span className="block text-accent">Manufacturer &amp; Stockist</span>
        </h2>
        <p className="mt-5 max-w-xl text-[1.05rem] text-slate-300">
          Stainless steel, carbon steel, alloy steel, duplex and nickel alloy pipes, tubes, buttweld &amp; forged
          fittings, flanges, sheets and fasteners – supplied from Mumbai with full test certification.
        </p>
        <ul className="mt-6 grid gap-2">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-slate-200">
              <FiCheckCircle className="text-accent shrink-0" /> {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-light">
            Get a Quote <FiArrowRight />
          </Link>
          <a href={CATALOGUE_PDF} download="Maruti-Steel-Alloys-Catalogue.pdf" className="btn border border-white/30 text-white hover:bg-white/10">
            <FiDownload /> Download Catalogue
          </a>
        </div>
      </div>

      <div className="hidden lg:block">
        <div className="rounded-2xl bg-white p-6 shadow-2xl">
          <Image
            src={catalogImages.productRange}
            alt="Pipes, fittings, flanges and valves supplied by Maruti Steel Alloys"
            width={541}
            height={304}
            className="w-full h-auto"
            priority
          />
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-[0.8rem] font-medium text-slate-600">
            <Link href="/product/pipe" className="rounded-lg bg-slate-50 py-2 hover:text-brand">Pipes &amp; Tubes</Link>
            <Link href="/product/pipeFettings" className="rounded-lg bg-slate-50 py-2 hover:text-brand">Fittings</Link>
            <Link href="/product/flanges" className="rounded-lg bg-slate-50 py-2 hover:text-brand">Flanges</Link>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-white/10 bg-navy/60">
      <dl className="container-x grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-5 text-center">
            <dt className="text-[0.8rem] text-slate-400">{s.label}</dt>
            <dd className="font-display text-[1.3rem] md:text-[1.5rem] font-bold text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default HeroSection;
