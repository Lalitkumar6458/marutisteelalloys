import Image from "next/image";
import Link from "next/link";
import PageHeading from "@/components/Base/PageHeading";
import SectionHeading from "@/components/SmallComponents/SectionHeading";
import CatalogGallery from "@/components/Base/CatalogGallery";
import CatalogueCTA from "@/components/Base/CatalogueCTA";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import { fabricationData, companyProfile, catalogImages } from "@/public/constantData";
import bannerImg from "../public/Images/productImg.jpeg";

const services = [
  { name: "Tube Shell Heat Exchangers", desc: "Shell & tube and U-tube bundle heat exchangers in SS, duplex, cupro-nickel and nickel alloys." },
  { name: "Ring Puddle Pipes", desc: "Puddle flange pipes for water tanks, STPs and civil structures in SS and CS." },
  { name: "Air Dryers & Tanks", desc: "Air dryer vessels, storage tanks and process tanks fabricated as per drawing." },
  { name: "Pipe Spools & Manifolds", desc: "Pre-fabricated pipe spools, headers, manifolds and skid piping with flanges & valves." },
  { name: "Mitre & Fabricated Bends", desc: "Large diameter mitre bends, lobster-back bends and fabricated reducers." },
  { name: "Customised Jobs", desc: "Any special job as per customer drawing, specification and TPI requirement." },
];

const Fabrication = () => (
  <div>
    <Seo
      path="/fabrication"
      title="Pipe Fabrication & Heat Exchanger Fabrication Jobs in Mumbai"
      description="Fabricated pipes & jobs as per drawing – tube shell heat exchangers, ring puddle pipes, air dryers, tanks, pipe spools up to 72 inch NB, 0.8–50 mm thick and 30 m long in SS, duplex, Inconel, Hastelloy & CS."
      image="/Images/catalog/fab-7.webp"
      jsonLd={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Fabrication", path: "/fabrication" }])}
    />
    <PageHeading heading="Fabricated Pipe & Jobs" img={bannerImg} bredcurm="Fabrication" />

    <div className="container-x my-[40px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-[1.6rem] md:text-[2.1rem] font-Roboto font-semibold text-dark-cl">
            Fabrication Jobs as per Customer Drawing &amp; Special Requirement
          </h2>
          <p className="mt-3 font-poppins">{companyProfile.fabrication}</p>
          <p className="mt-3 font-poppins">
            Our fabrication shop works with the same certified raw material we stock – Stainless Steel, Duplex, Super Duplex,
            SMO 254, Monel, Inconel, Hastelloy, Titanium, Alloy 20, Carbon Steel and Alloy Steel – so you get a single source
            for material, fabrication, testing and documentation.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href="/contact" className="bg-dark-cl text-white h-[48px] px-5 rounded font-poppins inline-flex items-center">
              Send Your Drawing
            </Link>
            <a href="https://wa.me/919769962083" target="_blank" rel="noopener noreferrer" className="border border-dark-cl text-dark-cl h-[48px] px-5 rounded font-poppins inline-flex items-center">
              WhatsApp Enquiry
            </a>
          </div>
        </div>
        <Image
          src={catalogImages.hero}
          alt="Industrial process plant piping and equipment"
          width={1118}
          height={862}
          className="w-full h-auto rounded-xl shadow-boxshadow"
          priority
        />
      </div>

      <section className="mt-[50px]">
        <SectionHeading text="What we fabricate" heading="Fabrication Services" />
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {services.map((s) => (
            <li key={s.name} className="border rounded-lg p-5 shadow-sm border-t-4 border-t-pink">
              <h3 className="font-Oswald text-[1.3rem] text-dark-cl">{s.name}</h3>
              <p className="font-poppins text-[0.95rem] text-gray-600 mt-1">{s.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-[50px] overflow-auto">
        <h2 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-dark-cl mb-4">Fabrication Capability</h2>
        <table className="spec-table border border-collapse w-full">
          <tbody>
            {Object.keys(fabricationData.specs).map((k) => (
              <tr key={k} className="even:bg-slate-100">
                <th scope="row" className="w-[25%] text-left border p-2 font-Roboto font-semibold text-dark-cl">{k}</th>
                <td className="text-left border p-2 font-Roboto">{fabricationData.specs[k]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <CatalogGallery title="Our Fabrication Work" items={fabricationData.images} variant="circle" />
    </div>
    <CatalogueCTA />
  </div>
);

export default Fabrication;
