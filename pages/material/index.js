import Link from "next/link";
import PageHeading from "@/components/Base/PageHeading";
import SectionHeading from "@/components/SmallComponents/SectionHeading";
import alloysImg from "../../public/Images/AlloysImg.jpg";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import CatalogueCTA from "@/components/Base/CatalogueCTA";
import { GradeData } from "@/public/constantData";

const groups = [
  { name: "Stainless Steel", link: "/material/StainlessSteel", desc: "304, 304L, 304H, 310S, 316, 316L, 316Ti, 317L, 321, 347, 904L" },
  { name: "Carbon Steel", link: "/material/CarbonSteel", desc: "A106 Gr. B, A53, API 5L X42–X70, A333 Gr. 6, A105, A234 WPB" },
  { name: "Inconel Alloys", link: "/material/alloys/InconelAlloys", desc: "Inconel 600, 601, 625, 718, Incoloy 800, 825" },
  { name: "Monel Alloys", link: "/material/alloys/MonelAlloys", desc: "Monel 400, Monel K500" },
  { name: "Hastelloy", link: "/material/alloys/Hastelloy", desc: "Hastelloy C276, C22, B2, X" },
  { name: "Duplex Alloys", link: "/material/alloys/DuplexAlloys", desc: "UNS S31803, S32205" },
  { name: "Super Duplex Alloys", link: "/material/alloys/SuperDuplexAlloys", desc: "UNS S32750, S32760" },
  { name: "Cupro Nickel Alloys", link: "/material/alloys/CuproNickelAlloys", desc: "Cu-Ni 90/10 (C70600), 70/30 (C71500)" },
  { name: "SMO 254", link: "/material/alloys/SMO254", desc: "UNS S31254 super austenitic" },
  { name: "Alloy 20", link: "/material/alloys/Alloy20", desc: "UNS N08020 / Carpenter 20" },
  { name: "Titanium", link: "/material/alloys/Titanium", desc: "Titanium Grade 2, 5, 7" },
];

const MaterialIndex = () => (
  <div>
    <Seo
      path="/material"
      title="Materials & Grades – Stainless, Carbon, Alloy Steel & Nickel Alloys"
      description="Materials supplied by Maruti Steel Alloys: stainless steel, carbon steel, alloy steel, duplex, super duplex, Inconel, Monel, Hastelloy, cupro-nickel, SMO 254, Alloy 20 and titanium in all product forms."
      jsonLd={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Material", path: "/material" }])}
    />
    <PageHeading heading="Materials & Grades" img={alloysImg} bredcurm="Material" />
    <div className="container-x my-[40px]">
      <SectionHeading text="Ferrous & Non-Ferrous" heading="Materials We Supply" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {groups.map((g) => (
          <li key={g.link}>
            <Link href={g.link} className="block h-full border rounded-lg p-5 shadow-sm hover:shadow-boxshadow hover:border-pink transition-all">
              <h2 className="font-Oswald text-[1.4rem] text-dark-cl">{g.name}</h2>
              <p className="font-poppins text-[0.9rem] text-gray-600 mt-1">{g.desc}</p>
              <span className="inline-block mt-3 text-pink font-poppins text-[0.9rem]">View products →</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-[50px] overflow-auto">
        <h2 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-dark-cl mb-4">Grade Chart</h2>
        <table className="spec-table border border-collapse w-full">
          <tbody>
            {Object.keys(GradeData.gardeData).map((k) => (
              <tr key={k} className="even:bg-slate-100">
                <th scope="row" className="w-[25%] text-left border p-2 font-Roboto font-semibold text-dark-cl">{k}</th>
                <td className="text-left border p-2 font-Roboto">{GradeData.gardeData[k]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    <CatalogueCTA compact />
  </div>
);

export default MaterialIndex;
