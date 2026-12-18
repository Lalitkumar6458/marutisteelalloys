import { applicationsData } from '@/public/constantData';
import Image from 'next/image';
import React from 'react'
import { BiArrowFromLeft } from 'react-icons/bi';
import img from "../../public/Images/ProductMain/Group 1095.jpg";
const Application = ({name}) => {
  return (
    <div className="mt-9 mb-6">
      <div className="border-b border-slate-200 pb-3">
        <h3 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-slate-900">
          Applications and Uses of {name}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 mt-5">
        <div className="flex items-center justify-start">
          <ul>
            {applicationsData.listdata.map((item) => {
              return (
                <li
                  className="text-[0.98rem] md:text-[1.05rem] text-slate-700 mb-3 flex items-center gap-2"
                  key={item}
                >
                  <BiArrowFromLeft />
                  {item}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="">
          <img src={img.src} alt={`Applications of ${name}`} loading="lazy" className="w-full h-auto rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default Application