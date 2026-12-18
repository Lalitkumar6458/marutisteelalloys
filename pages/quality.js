import React from 'react'
import PageHeading from '@/components/Base/PageHeading'
import img from "../public/Images/qualityImg.jpg"
import Image from 'next/image'

import{FaBalanceScale} from "react-icons/fa"
import { RiStarFill, RiRocketFill, RiHandHeartFill,RiTestTubeFill, RiToolsFill, RiCheckDoubleFill, RiEyeFill } from 'react-icons/ri';
import SectionHeading from '@/components/SmallComponents/SectionHeading'
import Seo, { breadcrumbLd } from '@/components/Base/Seo'
import CatalogGallery from '@/components/Base/CatalogGallery'
import Certifications from '@/components/Home/Certifications'
import CatalogueCTA from '@/components/Base/CatalogueCTA'
import { manufacturingProcess, catalogImages, companyProfile } from '@/public/constantData'
const quality = () => {
  const principles = [
    {
      icon: <RiStarFill />,
      heading: "Customer Satisfaction is Paramount",
      text: "Our utmost priority is to ensure the complete satisfaction of our customers."
    },
    {
      icon: <RiRocketFill />,
      heading: "Pioneering Excellence in Our Field",
      text: "Within our industry, we relentlessly pursue leadership, aiming to set the benchmark for excellence."
    },
    {
      icon: <RiHandHeartFill />,
      heading: "Unwavering Commitment to Honoring Commitments",
      text: "We are resolute in fulfilling our commitments to the best of our capabilities."
    },
    {
      icon: <FaBalanceScale />,
      heading: "Integrity and Fairness in All Endeavors",
      text: "As an organization, we are unwaveringly dedicated to upholding integrity and fairness in every facet of our operations."
    }
  ];
 const steps= [
    {
      icon: <RiTestTubeFill />,
      heading: "Comprehensive Material Testing",
      text: "Our process begins with rigorous testing of raw materials to ensure their integrity and suitability for our products."
    },
    {
      icon: <RiToolsFill />,
      heading: "Real-time Application Assessment",
      text: "Our adept technical team conducts thorough on-line assessments, scrutinizing every facet of the application process."
    },
    {
      icon: <RiCheckDoubleFill />,
      heading: "Rigorous Component Inspection",
      text: "Each finished component undergoes a rigorous inspection process. This encompasses both written and approved protocols as part of our Quality Management System."
    },
    {
      icon: <RiEyeFill />,
      heading: "Visual Inspection",
      text: "We emphasize visual scrutiny to ensure that every component meets our exacting standards."
    }
  ]
  return (
    <div>
    <Seo
      path="/quality"
      title="Quality, Manufacturing Process & Third-Party Inspection"
      description="Quality assurance at Maruti Steel Alloys – ISO 9001:2015 system, EN 10204 3.1/3.2 certificates, PMI & third-party inspection, hot & cold forming of buttweld fittings, flange forging, heat treatment and export packing."
      image="/Images/catalog/tpi-hero.webp"
      jsonLd={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Quality", path: "/quality" }])}
    />
    <PageHeading heading="Quality Assurance" img={img} bredcurm="quality"/>
    <div className='mt-[40px] mb-[40px] container-x'>
    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
    <div className=''>
    <h2 className='w-full text-[2rem] border-b relative font-exo'> Quality Policy – Maruti Steel Alloys
    <div className='w-[100px] bg-mainRed  h-[3px]'></div>
    </h2>

    <p className='mt-3 text-[1rem] font-poppins'>
    Renowned for their exceptional quality and lasting endurance, our offerings have garnered widespread acclaim. Our production methodology is underpinned by a rigorous quality control framework aligned with global standards. This dedication to quality serves as a significant draw for our discerning clientele, resulting in a high level of consumer endorsement. Our team of adept quality control specialists diligently oversees the entire manufacturing continuum, commencing with the sourcing of raw materials and culminating with the dispatch of the finalized products.
    </p>
    <p className='mt-3 text-[1rem] font-poppins'>{companyProfile.aims}</p>
    <p className='mt-3 text-[1rem] font-poppins'>All products are supplied with EN 10204 3.1 / 3.2 material test certificates. On request, material is inspected by third-party inspection agencies (TPI) using PMI / XRF analysers before dispatch. Our management system is certified to ISO 9001:2015 (Quality), ISO 14001:2015 (Environment) and ISO 45001:2015 (Health &amp; Safety), with PED and CE compliance for pressure equipment.</p>
    <p className='mt-3 font-Oswald text-[1.2rem] text-pink uppercase'>&ldquo;{companyProfile.motto}&rdquo;</p>
    </div>
    <div className=' overflow-hidden p-1 border rounded-md'>
    <Image className="w-full h-full object-cover hover:scale-110 rounded-md transition-all duration-700 ease-in-out" src={catalogImages.tpiHero} alt="Third party inspection of pipes and flanges at Maruti Steel Alloys" height={705} width={1400}/>
    </div>
    </div>

    <div className='mt-5'>
    <SectionHeading heading={"Our Principles"}/>
    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-5'>
    {
      principles.map((point,index)=>{
        return   <div key={index} className=" shadow rounded-md p-3 flex items-center flex-col justify-center gap-3 border">
        <div className='text-[2rem] text-dark-pink'> {point.icon}</div>
           <div className="flex items-center flex-col justify-center gap-3">
             <h3 className="text-[1rem] font-semibold text-dark-cl text-center">{point.heading}</h3>
             <p className="text-gray-600 text-center text-[0.9rem] font-Roboto text-ellipsis overflow-hidden">{point.text}</p>
           </div>
         </div>
      })
    }
    </div>
    </div>

    <div className='mt-8'>
    <SectionHeading heading={"Quality Testing and Inspection Process"}/>
    <p className='mt-3 text-center text-[1.2rem] font-Roboto text-gray-700'>Our meticulous testing and inspection procedures uphold the highest standards of quality assurance. These steps are executed under the purview of accredited and approved laboratories.</p>

    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-5'>
    {
      steps.map((point,index)=>{
        return   <div key={index} className=" shadow rounded-md p-3 flex items-center flex-col justify-center gap-3 border">
        <div className='text-[2rem] text-dark-pink'> {point.icon}</div>
           <div className="flex items-center flex-col justify-center gap-3">
             <h3 className="text-[1rem] font-semibold text-dark-cl text-center">{point.heading}</h3>
             <p className="text-gray-600 text-center text-[0.9rem] font-Roboto text-ellipsis overflow-hidden">{point.text}</p>
           </div>
         </div>
      })
    }
    </div>
    </div>
 

    <section className='mt-12'>
      <SectionHeading text="How we make it" heading={"Manufacturing Process"} />
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 items-center'>
        <div className='flex justify-center'>
          <div className='w-[240px] h-[240px] catalog-circle overflow-hidden'>
            <Image src={manufacturingProcess.hotForming} alt="Hot forming of buttweld elbow by induction bending" width={420} height={420} className='w-full h-full object-cover scale-110'/>
          </div>
        </div>
        <div className='md:col-span-2'>
          <h3 className='text-[1.5rem] font-Roboto font-semibold text-dark-cl'>Butt-Welding Fittings</h3>
          <p className='mt-2 font-poppins'>Various hot forming and cold forming methods are used to manufacture wrought fittings:</p>
          <ul className='mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 font-poppins'>
            {manufacturingProcess.buttWelding.map((m)=>(<li key={m} className='flex gap-2'><span className='text-pink font-bold'>✓</span>{m}</li>))}
          </ul>
        </div>
      </div>
      <CatalogGallery title="Manufacturing Process – Flanges & Fittings" items={manufacturingProcess.steps} variant="circle" as="h3" />
    </section>
    <section className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center'>
      <div>
        <h2 className='text-[1.6rem] md:text-[2rem] font-Roboto font-semibold text-dark-cl'>Third-Party Inspection (TPI)</h2>
        <p className='mt-2 font-poppins'>Every consignment can be inspected by an approved third-party agency of the customer&apos;s choice. Positive Material Identification (PMI) with handheld XRF analysers, dimensional checks, visual inspection and review of mill test certificates are carried out before packing and shipment.</p>
        <ul className='mt-3 font-poppins grid gap-1'>
          {["PMI / XRF alloy verification","Dimensional & visual inspection","Hydro / pressure test reports (where applicable)","EN 10204 3.1 / 3.2 certification","Export-worthy packing with end caps"].map((t)=>(<li key={t} className='flex gap-2'><span className='text-pink font-bold'>✓</span>{t}</li>))}
        </ul>
      </div>
      <Image src={catalogImages.tpiCollage} alt="PMI testing of flanges, valves and pipes during third-party inspection" width={1000} height={1043} className='w-full max-w-[520px] h-auto mx-auto'/>
    </section>
    </div>
    <Certifications showBrands={false} />
    <CatalogueCTA compact />
    </div>
  )
}

export default quality