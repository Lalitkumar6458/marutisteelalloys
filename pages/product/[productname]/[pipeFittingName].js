import React from "react";
import {
  ButtweldWeldPipeFittingsData,
  ThreadedPipeFittingsData,
  SocketWeldPipeFittingsData,
  catalogGallery,
} from "@/public/constantData";
import ProductCon from "@/components/Product/ProductCon";
import PageHeading from "@/components/Base/PageHeading";
import img from "../../../public/Images/productImg.jpeg";
import RigthSideBox from "@/components/Product/RigthSideBox";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import CatalogueCTA from "@/components/Base/CatalogueCTA";

const FITTINGS = {
  Buttweld_Pipe_Fittings: {
    data: ButtweldWeldPipeFittingsData,
    heading: "Buttweld Fittings",
    title: "Buttweld Pipe Fittings Manufacturer – Elbow, Tee, Reducer, Cap",
    description:
      "Seamless & welded buttweld pipe fittings 1/8\" to 82\" NB (15 NB to 3000 NB) – elbows, tees, reducers, caps, stub ends in SS A403, CS A234 WPB, alloy steel, duplex & nickel alloys. Manufacturer in Mumbai.",
    gallery: [catalogGallery.pipeFettings[0], catalogGallery.pipeFettings[2], catalogGallery.pipeFettings[3]],
  },
  Threaded_Pipe_Fittings: {
    data: ThreadedPipeFittingsData,
    heading: "Threaded Fittings",
    title: "Threaded / Screwed Pipe Fittings Supplier – 2000#, 3000#, 6000#",
    description:
      "Forged threaded (screwed) pipe fittings 1/8\" to 4\" NB in 2000#, 3000# & 6000# – elbows, tees, couplings, unions, plugs, bushings, nipples in SS, CS & alloy steel. Supplier in Mumbai, India.",
    gallery: [catalogGallery.pipeFettings[1]],
  },
  Socket_Pipe_Fittings: {
    data: SocketWeldPipeFittingsData,
    heading: "Socket Weld Fittings",
    title: "Socket Weld Pipe Fittings Supplier – 3000#, 6000#, 9000#",
    description:
      "Forged socket weld fittings 1/8\" to 4\" NB in 3000#, 6000# & 9000# as per ASME B16.11 – elbows, tees, couplings, caps in SS A182, CS A105, alloy steel & duplex. Stockist in Mumbai.",
    gallery: [catalogGallery.pipeFettings[1]],
  },
};

const PipeFittingPage = ({ pipeFittingName }) => {
  const { data, heading, title, description, gallery } = FITTINGS[pipeFittingName];
  const path = `/product/pipeFettings/${pipeFittingName}`;
  return (
    <div className="">
      <Seo
        path={path}
        title={title}
        description={description}
        image={data.ogImg}
        jsonLd={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/product" },
          { name: "Pipe Fittings", path: "/product/pipeFettings" },
          { name: heading, path },
        ])}
      />
      <PageHeading
        heading={heading}
        img={img}
        bredcurm={heading}
        parent={{ name: "Pipe Fittings", link: "/product/pipeFettings" }}
        asH1={false}
      />
      <div className="container-x grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 py-12">
        <div className="min-w-0">
          <ProductCon data={data} name={heading} heading={true} grade={true} gallery={gallery} />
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
    paths: Object.keys(FITTINGS).map((pipeFittingName) => ({
      params: { productname: "pipeFettings", pipeFittingName },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return { props: { pipeFittingName: params.pipeFittingName } };
}

export default PipeFittingPage;
