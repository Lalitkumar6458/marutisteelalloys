import React from 'react'
import {
  GradeData,
  applicationsData,
  pipeData,
  ValvesData,
  GasketData,
  SocketWeldPipeFittingsData,
} from "@/public/constantData";
import Image from 'next/image'
import Link from 'next/link'
import {BiArrowFromLeft} from "react-icons/bi"
import Application from './Application'
import SupplierCities from './SupplierCities'
import SupplierCountries from './SupplierCountries';
import CatalogGallery from '../Base/CatalogGallery';

const ProductCon = ({data,name,grade,heading,gallery}) => {
   
const SpecificationsKey = Object.keys(data.Specifications);
const GradeKey = Object.keys(GradeData.gardeData);

  return (
    <div className="">
      <div className="w-full aspect-[16/8] rounded-2xl overflow-hidden bg-slate-100">
        <Image
          className="w-full h-full object-cover"
          src={data.img}
          alt={`${name} - Maruti Steel Alloys`}
          width={900}
          height={500}
          priority
        />
      </div>
      <div className="mt-6">
        <h1 className="text-[1.7rem] md:text-[2.2rem] font-display font-bold text-slate-900 leading-tight">
          {name} Manufacturer, Supplier &amp; Stockist in Mumbai, India
        </h1>

        <div className="">
          <p className="text-[1rem] leading-relaxed text-slate-600 my-5">
            {data.text1}
          </p>
          {
            heading?<h2 className="text-[1.25rem] md:text-[1.5rem] font-display font-bold text-slate-900">
            {data.heading}
          </h2>:null
          }
          
          <p className="text-[1rem] leading-relaxed text-slate-600 my-5">
            {data.text2}
          </p>
          <p className="text-[1rem] leading-relaxed text-slate-600 my-5">
            {data.text3}
          </p>

          <CatalogGallery title={`${name} – Product Gallery`} items={gallery || []} variant="circle" cols={4} />
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-slate-900">
              Specifications – { name }
            </h2>
          </div>
          <div className="mt-3 ">
            <div className="overflow-auto">
              <table className="spec-table border border-collapse w-full">
                <thead>
                  <tr className="bg-navy text-white">
                    <th scope="col" className="text-left p-2 border text-[1rem] md:text-[1.1rem] font-Roboto">
                      {name}
                    </th>
                    <th scope="col" className="text-left p-2 border text-[1rem] md:text-[1.1rem] font-Roboto">
                      Specifications
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SpecificationsKey.map((item) => {
                    return (
                      <tr key={item} className=" even:bg-slate-100">
                        <th scope="row" className="w-[28%] text-left border font-Roboto text-[0.95rem] md:text-[1.05rem] p-2 font-semibold capitalize text-slate-900">
                          {item}
                        </th>
                        <td className="w-[72%] text-left border font-Roboto text-[0.95rem] md:text-[1.05rem] p-2">
                          {data.Specifications[item]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {
              grade?<div className="overflow-auto">
              <table className="spec-table border border-collapse w-full">
                <thead>
                  <tr className="">
                    <th scope="col" className="text-left p-2 border text-[1rem] md:text-[1.1rem] font-Roboto bg-slate-200">Material</th>
                    <th scope="col" className="text-left p-2 border text-[1rem] md:text-[1.1rem] font-Roboto bg-slate-200">
                      {GradeData.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {GradeKey.map((item) => {
                    return (
                      <tr key={item} className=" even:bg-slate-100">
                        <th scope="row" className="w-[28%] text-left border font-Roboto text-[0.95rem] md:text-[1.05rem] p-2 font-semibold text-slate-900">
                          {item}
                        </th>
                        <td className="w-[72%] text-left border font-Roboto text-[0.95rem] md:text-[1.05rem] p-2">
                          {GradeData.gardeData[item]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>:null
            }
            
          </div>
          {data.type && data.type.length ? (
          <>
          <div className="border-b border-slate-200 pb-3 mt-12">
            <h2 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-slate-900">
              Types of {name}
            </h2>
          </div>

          <div className=" mb-[40px]">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {data.type.map((item) => {
                return (
                  <div key={item.name}>
                    <div className="card h-full overflow-hidden">
                      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                        <Image
                          className="w-full h-full object-cover"
                          src={item.img}
                          alt={`${item.name} - ${name}`}
                          width={500}
                          height={400}
                        />
                      </div>
                      <div className="p-3 flex items-center justify-center">
                        <h3 className="text-[1rem] font-display font-semibold text-slate-900 text-center">
                          {item.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          </>
          ) : null}
          <Application name={name} />
          <SupplierCities name={name} />
          <SupplierCountries name={name} />
        </div>
      </div>
    </div>
  );
}

export default ProductCon