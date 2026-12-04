"use client";

import { useRef, useState } from "react";
import { IconArrowUpRight, IconClock, IconMail, IconWorld } from "@tabler/icons-react";

export default function Hire() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name:"", email:"", subject:"", message:"", website:"" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type:"", message:"" });
  const handleChange = e => setFormData(s => ({ ...s, [e.target.name]: e.target.value }));
  const validate = () => { const e={}; if(!formData.name.trim())e.name="Please enter your name."; if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))e.email="Enter a valid email."; if(formData.subject.trim().length<3)e.subject="Add a short subject."; if(formData.message.trim().length<10)e.message="Tell me a little more about the project."; return e; };
  const handleSubmit = async e => {
    e.preventDefault();
    if (formData.website) return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    try {
      setSubmitting(true);
      setStatus({ type: "", message: "" });
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not send message.");
      setStatus({type:"success",message:"Message sent — I'll get back to you soon."});
      setFormData({name:"",email:"",subject:"",message:"",website:""});
    } catch {
      setStatus({type:"error",message:"Could not send. Please email me directly."});
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <main className="inner-page hire-page">
      <div className="page-container hire-layout">
        <section className="hire-copy" aria-labelledby="hire-heading">
          <span className="section-index hero-animate">Contact / Remote Roles &amp; Collaborations</span>
          <h1 id="hire-heading" className="page-title hero-animate">Work with<br /><em>Ahsan Ali Soomro</em></h1>
          <p className="page-lead hero-animate">
            Game Developer (Unity 6 · C# · Godot), AI Automation &amp; Workflows Builder, and Full-Stack Engineer open to remote roles, studio collaborations, and technical consulting.
          </p>
          <div className="contact-details hero-animate">
            <a href="mailto:ahsanalisoomro147@gmail.com">
              <IconMail /> <span><small>Email me</small>ahsanalisoomro147@gmail.com</span>
            </a>
            <div>
              <IconClock /><span><small>Response time</small>Usually within 24 hours</span>
            </div>
            <div>
              <IconWorld /><span><small>Location</small>Hyderabad, Pakistan · Remote Worldwide</span>
            </div>
          </div>
          <div className="about-socials hero-animate" style={{ marginTop: "28px" }}>
            <a href="https://www.linkedin.com/in/ahsanali-soomro" target="_blank" rel="me noopener noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/AhsanAli-Soomro" target="_blank" rel="me noopener noreferrer">GitHub ↗</a>
            <a href="https://play.google.com/store/apps/details?id=com.ahsstudio.arrowout" target="_blank" rel="me noopener noreferrer">Google Play (Arrow Out) ↗</a>
          </div>
        </section>
        <section className="contact-form-card hero-animate">
          <div className="form-header"><span>Project enquiry</span><i /></div>
          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <input type="text" name="website" value={formData.website} onChange={handleChange} tabIndex="-1" className="hidden" />
            <div className="form-row"><Field label="Your name" name="name" value={formData.name} onChange={handleChange} error={errors.name} placeholder="John Smith" /><Field label="Email address" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} placeholder="john@company.com" /></div>
            <Field label="What can I help with?" name="subject" value={formData.subject} onChange={handleChange} error={errors.subject} placeholder="Website redesign, web app..." />
            <Field textarea label="Tell me about the project" name="message" value={formData.message} onChange={handleChange} error={errors.message} placeholder="A short overview, timeline and goals..." />
            <p className={`form-status ${status.type}`}>{status.message}</p>
            <button className="button-primary form-submit" disabled={isSubmitting}>{isSubmitting?"Sending...":"Send enquiry"}<IconArrowUpRight size={18}/></button>
          </form>
        </section>
      </div>
    </main>
  );
}

function Field({ label, error, textarea, ...props }) { const Tag=textarea?"textarea":"input"; return <label className="form-field"><span>{label}</span><Tag {...props} rows={textarea?5:undefined}/>{error&&<small>{error}</small>}</label>; }
