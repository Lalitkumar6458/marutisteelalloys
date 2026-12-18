import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const empty = { name: "", email: "", phoneNo: "", message: "" };

/** Enquiry form (EmailJS – same service/template as before). */
const ContactForm = ({ heading, compact = !heading }) => {
  const [sending, setSending] = useState(false);
  const [formValues, setFormValues] = useState(empty);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((v) => ({ ...v, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!formValues.name.trim()) e.name = "Name is required";
    if (!formValues.email.trim()) e.email = "Email is required";
    if (!formValues.phoneNo.trim()) e.phoneNo = "Phone number is required";
    if (!formValues.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSending(true);
    emailjs.send("service_vrn7s1a", "template_0w32qnk", formValues, "ABenhngj8-8_hsN3K").then(
      () => {
        alert("Thank you! Your enquiry has been sent to Maruti Steel Alloys.");
        setSending(false);
        setFormValues(empty);
      },
      () => {
        alert("Sorry, the message could not be sent. Please call or email us.");
        setSending(false);
      }
    );
  };

  const err = (k) => (errors[k] ? <span className="mt-1 block text-[0.8rem] text-red-600">{errors[k]}</span> : null);

  return (
    <div className={compact ? "" : "card p-6 md:p-8"}>
      {heading ? (
        <>
          <h2 className="text-[1.5rem] md:text-[1.75rem] font-display font-bold text-slate-900">Send an Enquiry</h2>
          <p className="mt-1 text-[0.95rem] text-slate-600">Share your size, grade and quantity – we usually reply the same day.</p>
        </>
      ) : null}
      <form className={`grid gap-3 ${heading ? "mt-6" : ""}`} onSubmit={handleSubmit} noValidate>
        <div className={compact ? "grid gap-3" : "grid sm:grid-cols-2 gap-3"}>
          <label className="block">
            <span className="sr-only">Your name</span>
            <input type="text" className="input" placeholder="Your name" name="name" autoComplete="name" value={formValues.name} onChange={handleChange} />
            {err("name")}
          </label>
          <label className="block">
            <span className="sr-only">Phone number</span>
            <input type="tel" className="input" placeholder="Phone number" name="phoneNo" autoComplete="tel" value={formValues.phoneNo} onChange={handleChange} />
            {err("phoneNo")}
          </label>
        </div>
        <label className="block">
          <span className="sr-only">Email</span>
          <input type="email" className="input" placeholder="Email address" name="email" autoComplete="email" value={formValues.email} onChange={handleChange} />
          {err("email")}
        </label>
        <label className="block">
          <span className="sr-only">Requirement</span>
          <textarea
            className="input h-[110px] py-2"
            placeholder="Your requirement (product, size, grade, quantity)"
            name="message"
            value={formValues.message}
            onChange={handleChange}
          />
          {err("message")}
        </label>
        <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
          {sending ? "Sending…" : "Send Enquiry"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
