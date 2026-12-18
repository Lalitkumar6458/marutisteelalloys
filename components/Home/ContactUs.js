import { FiPhone, FiMail, FiMapPin, FiUser } from "react-icons/fi";
import { websiteData } from "@/public/constantData";
import ContactForm from "../Base/ContactForm";

const ContactUs = () => {
  const c = websiteData.contactInfo;
  const items = [
    { icon: <FiPhone />, label: "Phone", lines: [[`+91 ${c.mobileNo[0]}`, `tel:+91${c.mobileNo[0]}`], [`+91 ${c.mobileNo[1]}`, `tel:+91${c.mobileNo[1]}`], [`Tel: ${c.landline}`, "tel:+912266393892"]] },
    { icon: <FiMail />, label: "Email", lines: [[c.email[0], `mailto:${c.email[0]}`]] },
    { icon: <FiUser />, label: "Contact Person", lines: [["Mr. Bharat Modi"]] },
    { icon: <FiMapPin />, label: "Office", lines: [[c.address[0]]] },
  ];
  return (
    <section className="py-16 md:py-20 bg-slate-50">
      <div className="container-x grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <p className="eyebrow">Contact Us</p>
          <h2 className="mt-2 text-[1.9rem] md:text-[2.3rem] font-display font-bold leading-tight">Let&apos;s discuss your requirement</h2>
          <p className="mt-3 text-slate-600">Send your enquiry or drawing – our team will get back with price and delivery.</p>
          <ul className="mt-8 grid gap-5">
            {items.map((it) => (
              <li key={it.label} className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand text-white text-[1.1rem]">{it.icon}</span>
                <div>
                  <p className="text-[0.8rem] font-semibold uppercase tracking-wide text-slate-500">{it.label}</p>
                  {it.lines.map(([t, href]) =>
                    href ? (
                      <a key={t} href={href} className="block font-medium text-slate-800 hover:text-brand">{t}</a>
                    ) : (
                      <p key={t} className="font-medium text-slate-800">{t}</p>
                    )
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <ContactForm heading={true} />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
