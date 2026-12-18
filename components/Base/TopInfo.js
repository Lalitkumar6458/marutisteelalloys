import React from "react";
import { FaPhoneAlt, FaEnvelope, FaWhatsapp, FaFacebookF } from "react-icons/fa";
import { websiteData } from "@/public/constantData";

const TopInfo = () => {
  const { mobileNo, email } = websiteData.contactInfo;
  return (
    <div className="hidden md:block bg-navy text-slate-200 text-[0.85rem]">
      <div className="container-x flex items-center justify-between h-10">
        <div className="flex items-center gap-6">
          <a href={`tel:+91${mobileNo[0]}`} className="flex items-center gap-2 hover:text-white">
            <FaPhoneAlt className="text-accent text-[0.75rem]" /> +91 {mobileNo[0]}
          </a>
          <a href={`mailto:${email[0]}`} className="flex items-center gap-2 hover:text-white">
            <FaEnvelope className="text-accent text-[0.8rem]" /> {email[0]}
          </a>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline">ISO 9001:2015 · ISO 14001 · ISO 45001 · PED · CE</span>
          <a href={`https://wa.me/91${mobileNo[0]}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-white">
            <FaWhatsapp />
          </a>
          <a href="https://www.facebook.com/profile.php?id=100064562211511" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white">
            <FaFacebookF />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopInfo;
