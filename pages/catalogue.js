import Image from "next/image";
import PageHeading from "@/components/Base/PageHeading";
import SectionHeading from "@/components/SmallComponents/SectionHeading";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import { CATALOGUE_PDF, weightFormulas, companyProfile } from "@/public/constantData";
import { FaFilePdf } from "react-icons/fa";
import bannerImg from "../public/Images/productImg.jpeg";

const pages = [
  "Cover", "Company Profile", "What We Do & Authorised Brands", "Pipes & Tubes", "Pipes & Tubes Fittings",
  "Flanges", "Fabricated Pipe & Job", "Other Products", "Manufacturing Process", "Stainless Steel Pipes",
  "Stainless Steel Sheet", "Flanges Dimension (ASME B16.5)", "Pipe Dimension & Weight (B36.10 / B36.19)", "Fasteners",
  "Third-Party Inspection", "S.S. Dairy Valves", "S.S. Dairy Fittings", "Formula of Calculating Weight",
  "Application Industries", "Get in Touch",
];

const Catalogue = () => (
  <div>
    <Seo
      path="/catalogue"
      title="Product Catalogue PDF – Pipes, Fittings, Flanges & Weight Charts"
      description="Download the Maruti Steel Alloys product catalogue (PDF): pipe, fitting & flange specifications, ASME B16.5 flange dimensions, pipe schedule weight chart, weight calculation formulas and dairy fittings."
      image="/Images/catalog/pages/page-01.webp"
      jsonLd={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Catalogue", path: "/catalogue" }])}
    />
    <PageHeading heading="Product Catalogue" img={bannerImg} bredcurm="Catalogue" />

    <div className="container-x my-[40px]">
      <div className="text-center">
        <p className="font-poppins max-w-3xl mx-auto">
          Browse all 20 pages of our catalogue below or download the full PDF to share with your purchase and
          engineering team.
        </p>
        <a
          href={CATALOGUE_PDF}
          download="Maruti-Steel-Alloys-Catalogue.pdf"
          className="mt-5 inline-flex items-center gap-2 bg-dark-cl text-white font-poppins font-semibold h-[52px] px-6 rounded hover:bg-pink transition-colors"
        >
          <FaFilePdf /> Download Catalogue (PDF, 5.7 MB)
        </a>
      </div>

      <section className="mt-[40px]">
        <SectionHeading text="Read online" heading="Catalogue Pages" />
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-8">
          {pages.map((title, i) => {
            const n = String(i + 1).padStart(2, "0");
            return (
              <li key={n}>
                <a
                  href={`/Images/catalog/pages/page-${n}.webp`}
                  target="_blank"
                  rel="noopener"
                  className="block border rounded-md overflow-hidden shadow-sm hover:shadow-boxshadow transition-shadow"
                >
                  <Image
                    src={`/Images/catalog/pages/page-${n}.webp`}
                    alt={`Maruti Steel Alloys catalogue page ${i + 1} – ${title}`}
                    width={1150}
                    height={1625}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="w-full h-auto"
                  />
                  <h3 className="p-2 text-center font-Oswald text-dark-cl text-[1rem]">
                    {i + 1}. {title}
                  </h3>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-[50px]">
        <SectionHeading text="Quick reference" heading="Formula of Calculating Weight" />
        <div className="overflow-auto mt-6">
          <table className="spec-table border border-collapse w-full">
            <thead>
              <tr className="bg-dark-cl text-white">
                <th scope="col" className="text-left p-2 border font-Roboto">Material / Product</th>
                <th scope="col" className="text-left p-2 border font-Roboto">Formula</th>
              </tr>
            </thead>
            <tbody>
              {weightFormulas.map((f) => (
                <tr key={f.name} className="even:bg-slate-100">
                  <th scope="row" className="text-left border p-2 font-Roboto font-semibold text-dark-cl w-[35%]">{f.name}</th>
                  <td className="text-left border p-2 font-Roboto">{f.formula}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-center font-Oswald text-[1.2rem] text-pink">{companyProfile.healthyBusiness}</p>
      </section>
    </div>
  </div>
);

export default Catalogue;
