import Link from "next/link";
import React from "react";
import { FiChevronRight, FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import ContactForm from "../Base/ContactForm";
import { websiteData } from "@/public/constantData";
import { NAV } from "../Base/Header";

const products = NAV.find((n) => n.name === "Products").submenu;
const materials = NAV.find((n) => n.name === "Materials").submenu;

const LinkList = ({ title, items, pathname }) => (
  <div className="card p-4">
    <h2 className="px-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-slate-500">{title}</h2>
    <ul className="mt-2">
      {items.map((item) => {
        const active = pathname === item.link;
        return (
          <li key={item.link}>
            <Link
              href={item.link}
              className={`flex items-center justify-between rounded-md px-2 py-2 text-[0.93rem] ${
                active ? "bg-brand text-white" : "text-slate-700 hover:bg-slate-50 hover:text-brand"
              }`}
            >
              {item.name}
              <FiChevronRight className={active ? "" : "opacity-40"} />
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);

const RigthSideBox = ({ pathname }) => {
  const c = websiteData.contactInfo;
  return (
    <div className="grid gap-5">
      <div className="card p-5 bg-navy border-navy text-white">
        <h2 className="text-[1.15rem] font-display font-bold text-white">Get a Quote</h2>
        <p className="mt-1 text-[0.85rem] text-slate-300">Send size, grade &amp; quantity.</p>
        <div className="mt-4 [&_.input]:bg-white">
          <ContactForm />
        </div>
      </div>
      <LinkList title="Our Products" items={products} pathname={pathname} />
      <LinkList title="Materials" items={materials} pathname={pathname} />
      <div className="card p-5">
        <h2 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-slate-500">Contact</h2>
        <p className="mt-3 font-semibold text-slate-900">{c.contactPerson[0]}</p>
        <ul className="mt-2 grid gap-2 text-[0.92rem]">
          <li><a href={`tel:+91${c.mobileNo[0]}`} className="flex items-center gap-2 hover:text-brand"><FiPhone className="text-brand" /> +91 {c.mobileNo[0]}</a></li>
          <li><a href={`tel:+91${c.mobileNo[1]}`} className="flex items-center gap-2 hover:text-brand"><FiPhone className="text-brand" /> +91 {c.mobileNo[1]}</a></li>
          <li><a href="tel:+912266393892" className="flex items-center gap-2 hover:text-brand"><FiPhone className="text-brand" /> {c.landline}</a></li>
          <li><a href={`mailto:${c.email[0]}`} className="flex items-center gap-2 hover:text-brand break-all"><FiMail className="text-brand shrink-0" /> {c.email[0]}</a></li>
          <li className="flex items-start gap-2"><FiMapPin className="text-brand mt-1 shrink-0" /> {c.address[0]}</li>
        </ul>
      </div>
    </div>
  );
};

export default RigthSideBox;
