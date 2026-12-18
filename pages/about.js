import React from "react";
import img from "../public/Images/aboutImg.jpg"
import PageHeading from '@/components/Base/PageHeading'
import aboutimg from "../public/Images/About/homeAbout.jpg"
import bgImg from "../public/Images/About/bgImg.jpg"
import Image from 'next/image'
import SectionHeading from '@/components/SmallComponents/SectionHeading'
import Link from 'next/link'
import {IoEye} from "react-icons/io5"
import{FaEye} from "react-icons/fa"
import { websiteData, companyProfile, catalogImages } from "@/public/constantData";
import Seo, { breadcrumbLd } from "@/components/Base/Seo";
import Certifications from "@/components/Home/Certifications";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import CatalogueCTA from "@/components/Base/CatalogueCTA";
const about = () => {
  const factSheet = [
    {
      heading: "Nature of Business",
      value: "Manufacturer, Stockist & Supplier",
    },
    {
      heading: "Company CEO",
      value: "MR. BHARAT MODI",
    },
    {
      heading: "Total Number of Employees",
      value: "Upto 10 People",
    },
    {
      heading: "Year of Establishment",
      value: "2015",
    },
    {
      heading: "Legal Status of Firm",
      value: "Individual - Proprietor",
    },
    {
      heading: "Annual Turnover",
      value: "Rs. 10-15 Crore",
    },
    {
      heading: "Banker",
      value: "KOTAK MAHINDRA BANK",
    },
    {
      heading: "GST No.",
      value: "27BREPG1665F1ZY",
    },
    {
      heading: "Payment Mode",
      value: "Cash,Credit Card,DD,Cheque",
    },
    {
      heading: "Shipment Mode",
      value: "By Road",
    },
    {
      heading: "Certifications",
      value: "ISO 9001:2015, ISO 14001:2015, ISO 45001:2015, PED, CE, MSME (Udyam)",
    },
    {
      heading: "Test Certificates",
      value: "EN 10204 3.1 / 3.2, Third Party Inspection (TPI)",
    },
  ];
  const OfferData=[{

    id:1,
    heading:"​TIMELY DELIVERY",
    text:"Leveraging our expertise, we orchestrate efficient, secure, and high-quality logistics operations, guaranteeing the punctual delivery of the precise metal products you require.",
    icon:require("../public/Images/Icons/Img1.png")
    
    },{
        id:2,
        heading:"COMPETITIVE PRICES",
        text:"As pioneers in the metals industry, we take immense pride in offering our clients not only superior-quality products but also at prices that are both reasonable and competitive.",
        icon:require("../public/Images/Icons/Img2.png")
    
    
    },
    {
        id:3,
        heading:"​QUALITY ACTIVITIES",
        text:"At Maruti Steel Alloys, we specialize in providing top-tier metal products that not only meet but exceed the most stringent specifications of our discerning clients.",
        icon:require("../public/Images/Icons/Img3.png")
    
    
    },
    {
        id:4,
        heading:"​LARGEST INVENTORY",
        text:"Benefit from our substantial stock and efficient delivery, where your satisfaction is paramount. Rely on us for dependable and punctual fulfillment of your requirements.",
        icon:require("../public/Images/Icons/Img4.png")
    
    
    },
    
    ]


  return (
    <div>
      <Seo
        path="/about"
        title="About Us – ISO 9001:2015 Certified Steel Manufacturer"
        description="Maruti Steel Alloys, Mumbai – ISO 9001, 14001, 45001, PED & CE certified manufacturer and stockist of pipes, fittings, flanges and nickel alloys since 2015. Authorised dealer of JSL, Jindal SAW, SAIL, Ratnamani, Outokumpu, POSCO and more."
        image="/Images/catalog/team-meeting.webp"
        jsonLd={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])}
      />
      <PageHeading heading="About Us" img={img} bredcurm="about us" />
      <div className="py-14 container-x">
        <SectionHeading heading={"Company Profile"} />
        <div
          className="flex items-start mt-[20px] gap-5 md:gap-4 flex-wrap lg:flex-nowrap"
        >
          <div className="w-[100%] lg:w-[60%]">
            <h2 className="text-[1.2rem]  md:text-[1.5rem] font-Roboto font-semibold text-blue-dark">
              <span className="capitalize">{websiteData.name}</span> – ISO
              9001:2015 certified manufacturer, stockist &amp; supplier of
              ferrous and non-ferrous metals since 2015.
            </h2>
            {[companyProfile.intro, companyProfile.fabrication, companyProfile.speciality, companyProfile.industries].map((t, i) => (
              <p key={i} className="mt-3 text-[1rem] md:text-[1.05rem] font-poppins">{t}</p>
            ))}
            <p className="mt-3 text-[1rem] md:text-[1.05rem] font-poppins">
              <strong>Stockist &amp; suppliers of:</strong> {companyProfile.stockistOf}
            </p>
          </div>
          <div className="w-[100%] lg:w-[38%] grid gap-3">
            <Image
              src={catalogImages.productRange}
              alt="Range of pipes, fittings, flanges and valves supplied by Maruti Steel Alloys"
              width={541}
              height={304}
              className="w-full h-auto rounded-md border p-1"
            />
            <Image
              src={catalogImages.pipesForging}
              alt="Stainless steel pipes and hot forging of fittings"
              width={604}
              height={558}
              className="w-full h-auto rounded-md border p-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-[40px] items-center">
          <div>
            <h2 className="text-[1.6rem] md:text-[2rem] font-Roboto font-semibold text-dark-cl">What We Do</h2>
            <p className="mt-2 font-poppins">{companyProfile.whatWeDo}</p>
            <p className="mt-3 font-Oswald text-[1.3rem] text-pink uppercase">&ldquo;{companyProfile.motto}&rdquo;</p>
            <h2 className="mt-6 text-[1.6rem] md:text-[2rem] font-Roboto font-semibold text-dark-cl">Our Aims &amp; Goals</h2>
            <p className="mt-2 font-poppins">{companyProfile.aims}</p>
          </div>
          <Image
            src={catalogImages.team}
            alt="Maruti Steel Alloys quality and planning team"
            width={723}
            height={468}
            className="w-full h-auto rounded-xl"
          />
        </div>
        <div className="">
          <div className="flex items-center justify-center flex-col gap-7 mt-[40px]">
            <SectionHeading heading={"Fact Sheet"} />
            <table
              className="border-[1px] border-solid border-slate-200 border-collapse w-full animate-section"
            >
              <tbody>
                {factSheet.map((item) => {
                  return (
                    <tr key={item.heading}>
                      <th scope="row" className="border-[1px] border-solid border-slate-200 text-[1rem] md:text-[1.1rem] p-2 font-Roboto font-semibold text-left w-[40%]">
                        {item.heading}
                      </th>
                      <td className="border-[1px] border-solid border-slate-200 text-[1rem] md:text-[1.1rem] p-2 font-poppins">
                        {item.value}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <WhyChooseUs />
      <Certifications />
      <div className="py-14 container-x">
        <SectionHeading text="Documents" heading={"Our Certificates"} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 max-w-3xl mx-auto">
          <div className="card p-2 overflow-hidden relative">
            <Link
              className=" absolute top-[20px] right-[10px] z-50 text-[14px]"
              href="/Images/Certificate/img.jpg"
              target="_blank"
              aria-label="View ISO certificate"
            >
              <span className="  absolute top-[10px] right-[10px] text-[25px] h-[40px] w-[40px] bg-brand rounded-full text-white  flex items-center justify-center">
                <FaEye className=" " />
              </span>
            </Link>
            <Image
              className="w-full h-auto rounded-lg"
              src={require("../public/Images/Certificate/img.jpg")}
              alt="Maruti Steel Alloys ISO 9001:2015 certificate"
              width={600}
              height={700}
            />
          </div>
          <div className="card p-2 overflow-hidden relative">
            <Link
              className=" absolute top-[20px] right-[10px] z-50 text-[14px]"
              href="/Images/Certificate/img2.jpg"
              target="_blank"
              aria-label="View Udyam certificate"
            >
              <span className="  absolute top-[10px] right-[10px] text-[25px] h-[40px] w-[40px] bg-brand rounded-full text-white  flex items-center justify-center">
                <FaEye className=" " />
              </span>
            </Link>
            <Image
              className="w-full h-auto rounded-lg"
              src={require("../public/Images/Certificate/img2.jpg")}
              alt="Maruti Steel Alloys Udyam (MSME) registration certificate"
              width={600}
              height={700}
            />
          </div>
        </div>
      </div>
      <CatalogueCTA compact />
    </div>
  );
}

export default about