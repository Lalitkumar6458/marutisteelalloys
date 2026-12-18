import { FaWhatsapp } from "react-icons/fa";
import { websiteData } from "@/public/constantData";

const Whatsappbtn = () => (
  <a
    href={`https://wa.me/91${websiteData.contactInfo.mobileNo[0]}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white text-[1.8rem] shadow-lg hover:scale-105 transition-transform"
  >
    <FaWhatsapp />
  </a>
);

export default Whatsappbtn;
