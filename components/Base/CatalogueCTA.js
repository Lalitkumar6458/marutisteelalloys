import Link from "next/link";
import Image from "next/image";
import { FiDownload, FiEye } from "react-icons/fi";
import { CATALOGUE_PDF } from "@/public/constantData";

/** Call-to-action strip for downloading / viewing the company catalogue. */
const CatalogueCTA = ({ compact = false }) => (
  <section aria-label="Download company catalogue" className={compact ? "py-10" : "py-16"}>
    <div className="container-x">
      <div className="relative overflow-hidden rounded-2xl bg-footerBg text-white grid md:grid-cols-3 items-center">
        <div className="md:col-span-2 p-7 md:p-10">
          <p className="eyebrow">Product Catalogue 2026</p>
          <h2 className="mt-2 text-[1.5rem] md:text-[2rem] font-display font-bold text-white leading-tight">
            Download our complete catalogue
          </h2>
          <p className="mt-3 text-slate-300 max-w-xl">
            20 pages of specifications, grades, ASME flange &amp; pipe dimension charts, weight formulas, fabrication
            work and dairy fittings – in one PDF.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={CATALOGUE_PDF} download="Maruti-Steel-Alloys-Catalogue.pdf" className="btn-light">
              <FiDownload /> Download PDF
            </a>
            <Link href="/catalogue" className="btn border border-white/30 text-white hover:bg-white/10">
              <FiEye /> View Online
            </Link>
          </div>
        </div>
        {!compact && (
          <div className="hidden md:flex justify-center p-8">
            <Image
              src="/Images/catalog/pages/page-01.webp"
              alt="Maruti Steel Alloys catalogue cover"
              width={200}
              height={283}
              className="rounded-lg shadow-2xl rotate-3"
            />
          </div>
        )}
      </div>
    </div>
  </section>
);

export default CatalogueCTA;
