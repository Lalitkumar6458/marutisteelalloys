import HeroSection from "@/components/Home/HeroSection";
import AboutHome from "@/components/Home/AboutHome";
import OurProducts from "@/components/Home/OurProducts";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import IndustriesServe from "@/components/Home/IndustriesServe";
import ContactUs from "@/components/Home/ContactUs";
import Certifications from "@/components/Home/Certifications";
import CatalogueCTA from "@/components/Base/CatalogueCTA";
import Seo from "@/components/Base/Seo";
import { SITE_URL } from "@/public/constantData";

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Maruti Steel Alloys",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        title="Pipes, Fittings & Flanges Manufacturer, Stockist in Mumbai"
        description="Maruti Steel Alloys – ISO 9001:2015 certified manufacturer & stockist of SS, CS, alloy steel, duplex & nickel alloy pipes, tubes, buttweld & forged fittings, flanges, sheets, fasteners and fabrication jobs in Mumbai, India."
        image="/Images/catalog/product-range.webp"
        jsonLd={websiteLd}
      />
      <HeroSection />
      <AboutHome />
      <OurProducts />
      <CatalogueCTA />
      <WhyChooseUs />
      <Certifications />
      <IndustriesServe />
      <ContactUs />
    </>
  );
}
