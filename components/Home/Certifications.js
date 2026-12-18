import Image from "next/image";
import { FiShield } from "react-icons/fi";
import SectionHeading from "../SmallComponents/SectionHeading";
import { certifications, authorisedBrands, catalogImages } from "@/public/constantData";

/** Certifications + authorised dealer brands (from the catalogue). */
const Certifications = ({ showBrands = true }) => (
  <section className="py-16 md:py-20 bg-slate-50">
    <div className="container-x">
      <SectionHeading text="Trusted & Certified" heading="Certifications & Approvals" />
      <ul className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {certifications.map((c) => (
          <li key={c.name} className="card p-4 flex items-start gap-3">
            <FiShield className="mt-0.5 text-[1.3rem] text-brand shrink-0" />
            <div>
              <h3 className="text-[0.98rem] font-display font-bold text-slate-900">{c.name}</h3>
              <p className="text-[0.82rem] text-slate-500">{c.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      {showBrands ? (
        <div className="mt-16">
          <SectionHeading text="Authorised Dealers & Stockist Of" heading="Brands We Deal In" />
          <div className="mt-8 card p-4">
            <Image
              src={catalogImages.brands}
              alt={`Authorised dealer and stockist of ${authorisedBrands.join(", ")}`}
              width={1389}
              height={476}
              className="w-full h-auto"
            />
          </div>
          <p className="sr-only">{authorisedBrands.join(", ")}</p>
        </div>
      ) : null}
    </div>
  </section>
);

export default Certifications;
