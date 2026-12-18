import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { FiChevronDown, FiMenu, FiX, FiDownload } from "react-icons/fi";
import { websiteData, CATALOGUE_PDF } from "@/public/constantData";

export const NAV = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  {
    name: "Products",
    link: "/product",
    submenu: [
      { name: "Pipes", link: "/product/pipe" },
      { name: "Tubes", link: "/product/tubes" },
      { name: "Pipe Fittings", link: "/product/pipeFettings" },
      { name: "Flanges", link: "/product/flanges" },
      { name: "Dairy Fittings", link: "/product/dairyFetting" },
      { name: "Fasteners", link: "/product/fasteners" },
      { name: "Sheet & Plate", link: "/product/SheetAndPlate" },
      { name: "Coils & Strips", link: "/product/CoilsAndStirps" },
      { name: "Valves", link: "/product/valves" },
      { name: "Gasket", link: "/product/gasket" },
    ],
  },
  {
    name: "Materials",
    link: "/material",
    submenu: [
      { name: "Stainless Steel", link: "/material/StainlessSteel" },
      { name: "Carbon Steel", link: "/material/CarbonSteel" },
      { name: "Inconel Alloys", link: "/material/alloys/InconelAlloys" },
      { name: "Monel Alloys", link: "/material/alloys/MonelAlloys" },
      { name: "Hastelloy", link: "/material/alloys/Hastelloy" },
      { name: "Duplex Alloys", link: "/material/alloys/DuplexAlloys" },
      { name: "Super Duplex Alloys", link: "/material/alloys/SuperDuplexAlloys" },
      { name: "Cupro Nickel Alloys", link: "/material/alloys/CuproNickelAlloys" },
      { name: "SMO 254", link: "/material/alloys/SMO254" },
      { name: "Alloy 20", link: "/material/alloys/Alloy20" },
      { name: "Titanium", link: "/material/alloys/Titanium" },
    ],
  },
  { name: "Fabrication", link: "/fabrication" },
  { name: "Quality", link: "/quality" },
  { name: "Catalogue", link: "/catalogue" },
  { name: "Contact", link: "/contact" },
];

const isActive = (path, link) => (link === "/" ? path === "/" : path === link || path.startsWith(link + "/"));

const Header = () => {
  const router = useRouter();
  const path = router.asPath.split(/[?#]/)[0];
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const close = () => { setOpen(false); setExpanded(null); };
    router.events.on("routeChangeComplete", close);
    return () => router.events.off("routeChangeComplete", close);
  }, [router.events]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-[1000] bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="container-x flex items-center justify-between h-[68px]">
        <Link href="/" aria-label="Maruti Steel Alloys - Home" className="flex items-center shrink-0">
          <Image src={websiteData.logo} alt="Maruti Steel Alloys logo" width={180} height={60} className="h-[46px] w-auto" priority />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.name} className="relative group">
                <Link
                  href={item.link}
                  className={`flex items-center gap-1 px-2 xl:px-3 py-2 rounded-md text-[0.92rem] font-medium ${
                    isActive(path, item.link) ? "text-brand" : "text-slate-700 hover:text-brand"
                  }`}
                >
                  {item.name}
                  {item.submenu ? <FiChevronDown className="text-[0.9rem] opacity-70" /> : null}
                </Link>
                {item.submenu ? (
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 absolute left-0 top-full pt-2">
                    <ul className={`card p-2 min-w-[240px] ${item.submenu.length > 8 ? "grid grid-cols-2 min-w-[440px]" : ""}`}>
                      {item.submenu.map((sub) => (
                        <li key={sub.link}>
                          <Link
                            href={sub.link}
                            className={`block px-3 py-2 rounded-md text-[0.9rem] ${
                              path === sub.link ? "bg-slate-100 text-brand" : "text-slate-700 hover:bg-slate-50 hover:text-brand"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={CATALOGUE_PDF} download="Maruti-Steel-Alloys-Catalogue.pdf" className="hidden 2xl:inline-flex btn-outline h-10 px-4">
            <FiDownload /> Catalogue
          </a>
          <Link href="/contact" className="hidden sm:inline-flex lg:hidden xl:inline-flex btn-primary h-10 px-4">
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700"
            aria-label="Open menu"
          >
            <FiMenu className="text-[1.3rem]" />
          </button>
        </div>
      </div>

    </header>

      {/* Mobile menu (outside <header>: backdrop-blur would trap position:fixed) */}
      {open ? (
      <div className="lg:hidden fixed inset-0 z-[1001]" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
        <div className="absolute right-0 top-0 h-full w-[85%] max-w-[340px] bg-white shadow-xl flex flex-col">
          <div className="flex items-center justify-between h-[68px] px-4 border-b">
            <span className="font-display font-bold text-navy">Menu</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200">
              <FiX className="text-[1.2rem]" />
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto p-3">
            {NAV.map((item) => (
              <li key={item.name} className="border-b border-slate-100 last:border-0">
                <div className="flex items-center justify-between">
                  <Link href={item.link} className={`block py-3 px-2 font-medium ${isActive(path, item.link) ? "text-brand" : "text-slate-800"}`}>
                    {item.name}
                  </Link>
                  {item.submenu ? (
                    <button
                      type="button"
                      aria-label={`Show ${item.name}`}
                      onClick={() => setExpanded(expanded === item.name ? null : item.name)}
                      className="w-10 h-10 inline-flex items-center justify-center"
                    >
                      <FiChevronDown className={`transition-transform ${expanded === item.name ? "rotate-180" : ""}`} />
                    </button>
                  ) : null}
                </div>
                {item.submenu && expanded === item.name ? (
                  <ul className="pb-2 pl-3">
                    {item.submenu.map((sub) => (
                      <li key={sub.link}>
                        <Link href={sub.link} className="block py-2 px-2 text-[0.92rem] text-slate-600 hover:text-brand">
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="p-4 border-t grid gap-2">
            <Link href="/contact" className="btn-primary w-full">Get a Quote</Link>
            <a href={CATALOGUE_PDF} download="Maruti-Steel-Alloys-Catalogue.pdf" className="btn-outline w-full">
              <FiDownload /> Download Catalogue
            </a>
          </div>
        </div>
      </div>
      ) : null}
    </>
  );
};

export default Header;
