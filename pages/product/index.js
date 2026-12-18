import PageHeading from '@/components/Base/PageHeading'
import React from 'react'
import img from "../../public/Images/productImg.jpeg"
import SectionHeading from '@/components/SmallComponents/SectionHeading'
import Link from 'next/link'
import Image from 'next/image'
import Seo, { breadcrumbLd } from '@/components/Base/Seo'
import CatalogueCTA from '@/components/Base/CatalogueCTA'
const index = () => {

const productData=[
    {
        id:1,
        heading:"Pipe",
        desc:'Seamless, ERW, EFW & welded pipes 1/8" to 82" NB',
        img:require("../../public/Images/product/pipeImg.jpg"),
        text:"",
        link:"/product/pipe",
    },
    {
        id:2,
        heading:"Tubes",
        desc:"Seamless, U-tubes, heat exchanger & hydraulic tubes",
        img:require("../../public/Images/product/img7.jpeg"),
        text:"",
        link:"/product/tubes",
    },
    {
        id:3,
        heading:"Flanges",
        desc:'WNRF, SORF, blind, spectacle & big size flanges up to 72" NB',
        img:require("../../public/Images/product/flange.png"),
        text:"",
        link:"/product/flanges",
    },
    {
        id:4,
        heading:"Fasteners",
        desc:"Bolts, nuts, studs, washers, anchors & rivets",
        img:require("../../public/Images/product/img10.png"),
        text:"",
        link:"/product/fasteners",
    },
    {
        id:5,
        heading:"Valves",
        desc:"Ball, gate, globe, check, butterfly & plug valves",
        img:require("../../public/Images/product/valveImg.jpeg"),
        text:"",
        link:"/product/valves",
    },
    {
        id:6,
        heading:"Pipe Fittings",
        desc:"Buttweld, socket weld & threaded fittings 15 NB – 3000 NB",
        img:require("../../public/Images/product/pipeFettings.jpg"),
        text:"",
        link:"/product/pipeFettings",
    },
    {
        id:7,
        heading:"Sheet & Plate",
        desc:"HR / CR sheets, plates, chequered & perforated sheets",
        img:require("../../public/Images/product/sheetImg.webp"),
        text:"",
        link:"/product/SheetAndPlate",
    },
    {
        id:8,
        heading:"Coils & Strips",
        desc:"Stainless steel coils, strips & slit coils",
        img:require("../../public/Images/product/Bgimg1.png"),
        text:"",
        link:"/product/CoilsAndStirps",
    },
    {
        id:9,
        heading:"Gasket",
        desc:"Spiral wound, RTJ, PTFE & insulation gaskets",
        img:require("../../public/Images/product/gasketImg.jpg"),
        text:"",
        link:"/product/gasket",
    }, {
        id:10,
        heading:"Dairy Fittings",
        desc:"TC, SMS & DIN dairy fittings, valves & spray balls",
        img:require("../../public/Images/product/dairyImg.jpeg"),
        text:"",
        link:"/product/dairyFetting",
    },
]
  return (
    <div className=''>
    <Seo
      path="/product"
      title="Products – Pipes, Tubes, Fittings, Flanges, Sheets & Fasteners"
      description="Complete product range of Maruti Steel Alloys: SS, CS, alloy steel, duplex & nickel alloy pipes, tubes, buttweld & forged fittings, flanges, sheets, plates, coils, valves, gaskets, fasteners and dairy fittings."
      jsonLd={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Products", path: "/product" }])}
    />
    <PageHeading heading="Our Products" img={img} bredcurm="Products"/>

    <section className='container-x py-14'>
    <SectionHeading text="Complete piping material" heading={"Our Product Range"} sub="Click a category for specifications, grades, sizes and photos." />
    <ul className='mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
    {productData.map((item)=>(
      <li key={item.id}>
        <Link href={item.link} className='group card h-full flex flex-col overflow-hidden hover:border-accent hover:shadow-boxshadow transition-shadow'>
          <div className='aspect-[16/10] overflow-hidden bg-slate-100'>
            <Image className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' src={item.img} alt={`${item.heading} supplier in Mumbai - Maruti Steel Alloys`} width={500} height={320}/>
          </div>
          <div className='p-5'>
            <h2 className='text-[1.15rem] font-display font-bold text-slate-900'>{item.heading}</h2>
            <p className='mt-1 text-[0.9rem] text-slate-600'>{item.desc}</p>
            <span className='mt-3 inline-block text-[0.9rem] font-semibold text-brand'>View details →</span>
          </div>
        </Link>
      </li>
    ))}
    </ul>
    </section>
    <CatalogueCTA compact />
    </div>
  )
}

export default index