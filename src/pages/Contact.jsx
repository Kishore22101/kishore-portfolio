import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Send, Download } from "lucide-react";
import ParticleWave from "../components/ParticleWave";
import { PROFILE } from "../data/portfolioData";
import { KineticWordReveal, KineticTextLine } from "../components/ScrollText";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [formOpen, setFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: "", message: "" });

    try {
      const payload = new FormData();
      payload.append("name", formData.fullName);
      payload.append("email", formData.email);
      payload.append("subject", formData.subject);
      payload.append("message", formData.message);
      payload.append("_subject", formData.subject);
      payload.append("_captcha", "false");
      payload.append("_template", "table");

      const response = await fetch("https://formsubmit.co/ajax/kishore22oct@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === "false") {
        throw new Error(result.message || "Unable to send message.");
      }

      setSubmitStatus({
        type: "success",
        message: "Thank you — your message was submitted successfully.",
      });
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Submission failed. Please check the FormSubmit verification email or write directly to kishore22oct@gmail.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact" className="relative z-10 pt-20 sm:pt-28">
      {/* Resume & Wave Horizon band mirroring WELCOME TO MY PLAYLIST */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-6">
            <h2 className="font-display-tight text-[clamp(2.8rem,6.5vw,5.4rem)] ice-glow-text mb-4">
              <KineticWordReveal text="Explore My" as="span" staggerSpan={0.03} />
              <br />
              <KineticWordReveal text="Resume & Work" as="span" staggerSpan={0.028} />
            </h2>
            <KineticTextLine delay={0.08}>
              <p className="text-base text-steel-300 max-w-md leading-relaxed">
                Full stack engineering, core Java projects, internships, and verified certifications in one concise document.
              </p>
            </KineticTextLine>
          </div>

          <div className="md:col-span-4 md:col-start-9 flex flex-col space-y-3 text-base font-medium text-steel-100">
            <KineticTextLine delay={0.05}>
              <a
                href={PROFILE.resumePath}
                download
                className="group inline-flex items-center gap-2 hover:text-ice-300 transition-colors w-fit"
              >
                <Download size={16} className="text-ice-300" />
                <span>Download Resume</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </KineticTextLine>
            <KineticTextLine delay={0.12}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 hover:text-ice-300 transition-colors w-fit"
              >
                <span>GitHub Repositories</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </KineticTextLine>
            <KineticTextLine delay={0.18}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 hover:text-ice-300 transition-colors w-fit"
              >
                <span>LinkedIn Profile</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </KineticTextLine>
          </div>
        </div>
      </div>

      {/* Interactive 3D Cyan Particle Wave Landscape */}
      <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[380px] overflow-hidden">
        <ParticleWave />
      </div>

      {/* Monumental GET IN TOUCH section */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-20 hairline-top">
        <KineticTextLine>
          <p className="text-xs sm:text-sm uppercase tracking-[0.16em] text-steel-400 mb-8">
            Get in touch
          </p>
        </KineticTextLine>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Giant monumental display links with character-by-character scroll stretch */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduceMotion ? {} : { x: 12 }}
              transition={{ duration: 0.2 }}
              className="font-display-tight text-[clamp(3.8rem,10vw,8.2rem)] text-steel-100 hover:text-ice-300 transition-colors leading-[0.88]"
            >
              <KineticWordReveal text="GitHub" staggerSpan={0.07} />
            </motion.a>

            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduceMotion ? {} : { x: 12 }}
              transition={{ duration: 0.2 }}
              className="font-display-tight text-[clamp(3.8rem,10vw,8.2rem)] text-steel-100 hover:text-ice-300 transition-colors leading-[0.88]"
            >
              <KineticWordReveal text="LinkedIn" staggerSpan={0.06} />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              whileHover={reduceMotion ? {} : { x: 12 }}
              transition={{ duration: 0.2 }}
              className="font-display-tight text-[clamp(3.8rem,10vw,8.2rem)] text-ice-400 hover:text-ice-200 transition-colors leading-[0.88] text-left"
            >
              <KineticWordReveal text="Email Me" staggerSpan={0.06} />
            </motion.button>

            <KineticTextLine delay={0.12} className="mt-10 space-y-3 text-sm text-steel-300">
              <p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-ice-300 transition-colors underline decoration-ice-300/40 underline-offset-4"
                >
                  {PROFILE.email}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={PROFILE.instagramPersonal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-steel-300 hover:text-ice-300 transition-colors"
                >
                  <span>Instagram · @itz.kizzzy</span>
                  <ArrowRight size={13} className="text-steel-500 group-hover:text-ice-300 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href={PROFILE.instagramDrawing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-steel-300 hover:text-ice-300 transition-colors"
                >
                  <span>Drawings · @kizzislost</span>
                  <ArrowRight size={13} className="text-steel-500 group-hover:text-ice-300 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
              <p className="text-steel-500">{PROFILE.location}</p>
            </KineticTextLine>
          </div>

          {/* Right: Direct working message form (FormSubmit) */}
          <div className="lg:col-span-5 lg:col-start-8 w-full">
            <div className={`surface-glow-panel rounded-2xl p-6 sm:p-8 transition-opacity duration-300 ${formOpen ? "border-ice-300/50" : ""}`}>
              <KineticWordReveal
                text="Send a Message"
                as="p"
                staggerSpan={0.026}
                className="font-display font-bold text-2xl uppercase tracking-wide text-steel-100 mb-2"
              />
              <p className="text-sm text-steel-400 mb-6">
                Share your requirements, opportunity, or project idea and I will reply directly via email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs text-steel-400 mb-1.5 block">Full Name</span>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-0 py-2.5 bg-transparent border-b border-steel-700 text-steel-100 placeholder:text-steel-500 focus:outline-none focus:border-ice-300 transition-colors text-sm"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs text-steel-400 mb-1.5 block">Email Address</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="name@example.com"
                      className="w-full px-0 py-2.5 bg-transparent border-b border-steel-700 text-steel-100 placeholder:text-steel-500 focus:outline-none focus:border-ice-300 transition-colors text-sm"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs text-steel-400 mb-1.5 block">Subject</span>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project, role, or collaboration"
                    className="w-full px-0 py-2.5 bg-transparent border-b border-steel-700 text-steel-100 placeholder:text-steel-500 focus:outline-none focus:border-ice-300 transition-colors text-sm"
                  />
                </label>

                <label className="block">
                  <span className="text-xs text-steel-400 mb-1.5 block">Message</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Write your message here"
                    className="w-full px-0 py-2.5 bg-transparent border-b border-steel-700 text-steel-100 placeholder:text-steel-500 focus:outline-none focus:border-ice-300 transition-colors text-sm resize-y"
                  />
                </label>

                <div className="pt-3 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-full bg-ice-400 hover:bg-ice-300 text-[#02050b] font-semibold text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send size={15} />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>

                {submitStatus.message && (
                  <p
                    role="status"
                    className={`text-sm pt-2 ${
                      submitStatus.type === "success" ? "text-ice-300" : "text-rose-300"
                    }`}
                  >
                    {submitStatus.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}