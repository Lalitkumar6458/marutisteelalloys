import React from "react";
import PageHeading from "@/components/Base/PageHeading";
import alloysImg from "../../../public/Images/AlloysImg.jpg";
import ProductCon from "@/components/Product/ProductCon";
import RigthSideBox from "@/components/Product/RigthSideBox";
import { StainlessSteel, CarbonSteel, catalogGallery } from "@/public/constantData";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import CatalogueCTA from "@/components/Base/CatalogueCTA";

const MATERIALS = {
  StainlessSteel: {
    heading: "Stainless Steel",
    data: StainlessSteel,
    title: "Stainless Steel Pipes, Fittings, Flanges & Sheets Stockist – 304, 316L, 904L",
    description:
      "Stainless steel 304, 304L, 316, 316L, 310S, 321, 347, 904L pipes, tubes, buttweld & forged fittings, flanges, sheets and fasteners with EN 10204 3.1 certificates. SS stockist in Mumbai, India.",
    gallery: [...catalogGallery.pipe.slice(3, 7), ...catalogGallery.SheetAndPlate.slice(0, 4)],
  },
  CarbonSteel: {
    heading: "Carbon Steel",
    data: CarbonSteel,
    title: "Carbon Steel Pipes, Fittings & Flanges Supplier – A106, A53, API 5L, A105",
    description:
      "Carbon steel ASTM A106 Gr. B, A53, API 5L X42–X70, A333 Gr. 6 pipes, A234 WPB fittings and A105 / A350 LF2 flanges. Carbon steel supplier & stockist in Mumbai, India.",
    gallery: [catalogGallery.pipeFettings[3], catalogGallery.flanges[4], catalogGallery.pipe[0]],
  },
};

const MaterialPage = ({ materialName }) => {
  const { heading, data, title, description, gallery } = MATERIALS[materialName];
  const path = `/material/${materialName}`;
  return (
    <div>
      <Seo
        path={path}
        title={title}
        description={description}
        image={data.ogImg}
        jsonLd={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Material", path: "/material" },
          { name: heading, path },
        ])}
      />
      <PageHeading heading={heading} img={alloysImg} bredcurm={heading} parent={{ name: "Material", link: "/material" }} asH1={false} />
      <div className="container-x grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 py-12">
        <div className="min-w-0">
          <ProductCon data={data} name={heading} grade={false} heading={false} gallery={gallery} />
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
    paths: Object.keys(MATERIALS).map((materialName) => ({ params: { materialName } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return { props: { materialName: params.materialName } };
}

export default MaterialPage;
