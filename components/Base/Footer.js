import Link from "next/link";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin, FiDownload } from "react-icons/fi";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa";
import { websiteData, CATALOGUE_PDF } from "@/public/constantData";

const products = [
  ["Pipes", "/product/pipe"], ["Tubes", "/product/tubes"], ["Pipe Fittings", "/product/pipeFettings"],
  ["Flanges", "/product/flanges"], ["Sheet & Plate", "/product/SheetAndPlate"], ["Coils & Strips", "/product/CoilsAndStirps"],
  ["Fasteners", "/product/fasteners"], ["Valves", "/product/valves"], ["Gasket", "/product/gasket"], ["Dairy Fittings", "/product/dairyFetting"],
];
const materials = [
  ["Stainless Steel", "/material/StainlessSteel"], ["Carbon Steel", "/material/CarbonSteel"], ["Inconel Alloys", "/material/alloys/InconelAlloys"],
  ["Monel Alloys", "/material/alloys/MonelAlloys"], ["Hastelloy", "/material/alloys/Hastelloy"], ["Duplex Alloys", "/material/alloys/DuplexAlloys"],
  ["Super Duplex Alloys", "/material/alloys/SuperDuplexAlloys"], ["Cupro Nickel Alloys", "/material/alloys/CuproNickelAlloys"],
  ["SMO 254", "/material/alloys/SMO254"], ["Alloy 20", "/material/alloys/Alloy20"], ["Titanium", "/material/alloys/Titanium"],
];
const company = [
  ["About Us", "/about"], ["Fabrication", "/fabrication"], ["Quality", "/quality"], ["Catalogue", "/catalogue"], ["Contact Us", "/contact"],
];

const Col = ({ title, links }) => (
  <div>
    <h2 className="text-[0.85rem] font-semibold uppercase tracking-[0.12em] text-white">{title}</h2>
    <ul className="mt-4 grid gap-2">
      {links.map(([n, l]) => (
        <li key={l}>
          <Link href={l} className="text-[0.92rem] text-slate-400 hover:text-white">{n}</Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const c = websiteData.contactInfo;
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-lg bg-white px-3 py-2">
            <Image src={websiteData.logo} alt="Maruti Steel Alloys" width={170} height={56} className="h-[42px] w-auto" />
          </div>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-slate-400">{websiteData.footerData.about}</p>
          <ul className="mt-5 grid gap-2 text-[0.92rem]">
            <li><a href={`tel:+91${c.mobileNo[0]}`} className="flex items-center gap-2 hover:text-white"><FiPhone className="text-accent" /> +91 {c.mobileNo[0]} / {c.mobileNo[1]}</a></li>
            <li><a href="tel:+912266393892" className="flex items-center gap-2 hover:text-white"><FiPhone className="text-accent" /> Tel: {c.landline}</a></li>
            <li><a href={`mailto:${c.email[0]}`} className="flex items-center gap-2 hover:text-white"><FiMail className="text-accent" /> {c.email[0]}</a></li>
            <li className="flex items-start gap-2"><FiMapPin className="text-accent mt-1 shrink-0" /> <address className="not-italic">{c.address[0]}</address></li>
          </ul>
          <div className="mt-5 flex gap-2">
            <a href={`https://wa.me/91${c.mobileNo[0]}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent"><FaWhatsapp /></a>
            <a href="https://www.facebook.com/profile.php?id=100064562211511" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent"><FaFacebookF /></a>
          </div>
        </div>
        <div className="lg:col-span-2"><Col title="Products" links={products} /></div>
        <div className="lg:col-span-3"><Col title="Materials" links={materials} /></div>
        <div className="lg:col-span-3">
          <Col title="Company" links={company} />
          <a href={CATALOGUE_PDF} download="Maruti-Steel-Alloys-Catalogue.pdf" className="btn-light mt-6 h-10">
            <FiDownload /> Download Catalogue
          </a>
          <p className="mt-4 text-[0.8rem] text-slate-500">GST: {websiteData.gstNo}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row gap-2 md:items-center md:justify-between text-[0.8rem] text-slate-500">
          <p>© {new Date().getFullYear()} {websiteData.name}. All rights reserved.</p>
          <p>
            Designed &amp; developed by{" "}
            <a className="text-slate-300 hover:text-white" href="https://www.linkedin.com/in/lalit-kumar-845a2123a" target="_blank" rel="noopener noreferrer">
              Lalit Kumar
            </a>
          </p>
        </div>
        <p className="container-x pb-5 text-[0.72rem] text-slate-600">{websiteData.footerData.footerBottom}</p>
      </div>
    </footer>
  );
};

export default Footer;
