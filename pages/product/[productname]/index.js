import React from "react";
import PageHeading from "@/components/Base/PageHeading";
import img from "../../../public/Images/productImg.jpeg";
import ProductCon from "@/components/Product/ProductCon";
import {
  pipeData,
  FlangesData,
  ValvesData,
  tubeData,
  fastenersData,
  GasketData,
  SheetPlateData,
  CoilsStripData,
  DairyFittings,
  productSeo,
  catalogGallery,
} from "@/public/constantData";
import PipeFitting from "@/components/Product/PipeFittings/PipeFitting";
import RigthSideBox from "@/components/Product/RigthSideBox";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import CatalogueCTA from "@/components/Base/CatalogueCTA";

// Existing URLs are kept unchanged (they are already indexed by Google).
const PRODUCTS = {
  pipe: { heading: "Pipes", data: pipeData },
  tubes: { heading: "Tubes", data: tubeData },
  pipeFettings: { heading: "Pipe Fittings", data: null },
  flanges: { heading: "Flanges", data: FlangesData },
  dairyFetting: { heading: "Dairy Fittings", data: DairyFittings },
  fasteners: { heading: "Fasteners", data: fastenersData },
  SheetAndPlate: { heading: "Sheet & Plate", data: SheetPlateData },
  CoilsAndStirps: { heading: "Coils & Strips", data: CoilsStripData },
  valves: { heading: "Valves", data: ValvesData },
  gasket: { heading: "Gasket", data: GasketData },
};

const ProductPage = ({ productname }) => {
  const { heading, data } = PRODUCTS[productname];
  const seo = productSeo[productname] || {};
  const path = `/product/${productname}`;
  const ogImg = data?.ogImg || "/Images/catalog/fit-buttweld.webp";

  return (
    <div>
      <Seo
        path={path}
        title={seo.title || `${heading} Supplier & Stockist in India`}
        description={seo.description || data?.text1?.slice(0, 160)}
        image={ogImg}
        jsonLd={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/product" },
          { name: heading, path },
        ])}
      />
      <PageHeading
        heading={heading}
        img={img}
        bredcurm={heading}
        parent={{ name: "Products", link: "/product" }}
        asH1={productname === "pipeFettings"}
      />

      {productname === "pipeFettings" ? (
        <PipeFitting gallery={catalogGallery.pipeFettings} />
      ) : (
        <div className="container-x grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 py-12">
          <div className="min-w-0">
            <ProductCon
              data={data}
              name={heading}
              heading={true}
              grade={true}
              gallery={catalogGallery[productname]}
            />
          </div>
          <aside className="h-fit">
            <RigthSideBox pathname={path} />
          </aside>
        </div>
      )}
      <CatalogueCTA compact />
    </div>
  );
};

export async function getStaticPaths() {
  return {
    paths: Object.keys(PRODUCTS).map((productname) => ({ params: { productname } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return { props: { productname: params.productname } };
}

export default ProductPage;
