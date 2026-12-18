import React from "react";
import SectionHeading from "@/components/SmallComponents/SectionHeading";
import Link from "next/link";
import Image from "next/image";
import { pipeFittingDat, ButtweldWeldPipeFittingsData } from "@/public/constantData";
import CatalogGallery from "@/components/Base/CatalogGallery";

const PipeFitting = ({ gallery = [] }) => {
  const specs = ButtweldWeldPipeFittingsData.Specifications;
  return (
    <div className="mt-[40px] mb-[40px] container-x">
      <SectionHeading text="15 NB to 3000 NB" heading={"Pipe Fittings We Offer"} />
      <p className="mt-4 max-w-4xl mx-auto text-center font-poppins text-gray-700">
        We manufacture and supply buttweld, forged socket weld and threaded pipe fittings in Stainless Steel,
        Carbon Steel, Alloy Steel, Duplex, Super Duplex, Nickel, Monel, Inconel, Incoloy, Hastelloy and Alloy 20
        with EN 10204 3.1 / 3.2 material test certificates and third-party inspection.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-[40px]">
        {pipeFittingDat.type.map((item) => (
          <Link href={item.link} key={item.link}>
            <div className=" h-[350px] shadow-boxshadow rounded-md">
              <div className="p-1 border h-[80%] rounded-md overflow-hidden">
                <Image
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-700 ease-in-out rounded-md"
                  src={item.img}
                  alt={`${item.name} - Maruti Steel Alloys`}
                  width={500}
                  height={400}
                />
              </div>
              <div className="h-[20%] flex items-center justify-center">
                <h2 className="text-[1.4rem] font-Oswald font-medium text-dark-cl">{item.name}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <CatalogGallery title="Pipe & Tube Fittings – Catalogue Gallery" items={gallery} variant="circle" />

      <section className="mt-6">
        <div className="border-b border-slate-200 pb-3 mb-4">
          <h2 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-slate-900">
            Pipe Fittings Specifications
          </h2>
        </div>
        <div className="overflow-auto">
          <table className="spec-table border border-collapse w-full">
            <tbody>
              {Object.keys(specs).map((k) => (
                <tr key={k} className="even:bg-slate-100">
                  <th scope="row" className="w-[28%] text-left border p-2 font-Roboto font-semibold text-dark-cl">{k}</th>
                  <td className="text-left border p-2 font-Roboto">{specs[k]}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="text-left border p-2 font-Roboto font-semibold text-dark-cl">Forged Fittings</th>
                <td className="text-left border p-2 font-Roboto">1/8&quot; NB to 4&quot; NB in 1000#, 2000#, 3000#, 6000# &amp; 9000# (ASME B16.11) – socket weld &amp; threaded</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default PipeFitting;
