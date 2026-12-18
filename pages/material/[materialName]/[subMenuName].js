import React from "react";
import PageHeading from "@/components/Base/PageHeading";
import img from "../../../public/Images/AlloysImg.jpg";
import RigthSideBox from "@/components/Product/RigthSideBox";
import Metarial from "@/components/Product/Metarial";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import CatalogueCTA from "@/components/Base/CatalogueCTA";

export const ALLOYS = {
  InconelAlloys: { heading: "Inconel Alloys", index: 0, title: "Inconel 600, 601, 625, 718 Pipes, Fittings & Flanges Supplier" },
  MonelAlloys: { heading: "Monel Alloys", index: 1, title: "Monel 400 & K500 Pipes, Fittings, Flanges & Round Bars Supplier" },
  Hastelloy: { heading: "Hastelloy", index: 2, title: "Hastelloy C276, C22, B2 Pipes, Fittings & Flanges Supplier" },
  DuplexAlloys: { heading: "Duplex Alloys", index: 3, title: "Duplex Steel S31803 / S32205 Pipes, Fittings & Flanges Supplier" },
  SuperDuplexAlloys: { heading: "Super Duplex Alloys", index: 4, title: "Super Duplex S32750 / S32760 Pipes, Fittings & Flanges Supplier" },
  CuproNickelAlloys: { heading: "Cupro Nickel Alloys", index: 5, title: "Cupro Nickel 90/10 & 70/30 Pipes, Fittings & Flanges Supplier" },
  SMO254: { heading: "SMO 254", index: 6, title: "SMO 254 (UNS S31254) Pipes, Fittings, Flanges & Sheets Supplier" },
  Alloy20: { heading: "Alloy 20", index: 7, title: "Alloy 20 (UNS N08020) Pipes, Fittings & Flanges Supplier" },
  Titanium: { heading: "Titanium", index: 8, title: "Titanium Grade 2, 5, 7 Pipes, Fittings, Flanges & Sheets Supplier" },
};

const AlloyPage = ({ subMenuName }) => {
  const { heading, index, title } = ALLOYS[subMenuName];
  const description = `${heading} seamless & welded pipes, tubes, buttweld & forged fittings, flanges, sheets and round bars with EN 10204 3.1 / 3.2 certificates. ISO 9001:2015 certified supplier & stockist in Mumbai, India.`;
  const path = `/material/alloys/${subMenuName}`;
  return (
    <div>
      <Seo
        path={path}
        title={`${title} in Mumbai`}
        description={description}
        image="/Images/catalog/pipe-nickel-alloy.webp"
        jsonLd={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Material", path: "/material" },
          { name: heading, path },
        ])}
      />
      <PageHeading heading={heading} img={img} bredcurm={heading} parent={{ name: "Material", link: "/material" }} />
      <div className="container-x grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 py-12">
        <div className="min-w-0">
          <Metarial index={index} heading={heading} />
        </div>
        <aside className="h-fit">
          <RigthSideBox pathname={path} />
        </aside>
      </div>
      <CatalogueCTA compact />
    </div>
  );
};

export async function getStaticPaths() {
  return {
    paths: Object.keys(ALLOYS).map((subMenuName) => ({ params: { materialName: "alloys", subMenuName } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return { props: { subMenuName: params.subMenuName } };
}

export default AlloyPage;
