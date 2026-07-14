"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Mail, Phone, MapPin, Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Globe as Facebook, Send, CheckCircle, AlertCircle, User, MessageSquare, FileText, Clock, ArrowRight } from 'lucide-react';
import { useTranslations } from "next-intl";
import { fadeInUp, fadeIn, staggerContainer, slideInLeft, slideInRight, scaleIn } from "@/lib/motion";
import { APP_NAME, APP_EMAIL, APP_PHONE, APP_ADDRESS } from "@/lib/data";

const toastVariants: Variants = {
  hidden: { opacity: 0, y: -24, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.95,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

const inputFocusVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub", color: "hover:text-white" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter", color: "hover:text-[#1DA1F2]" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", color: "hover:text-[#0A66C2]" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook", color: "hover:text-[#1877F2]" },
];

const officeHours = [
  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM EST" },
  { day: "Saturday", hours: "10:00 AM – 2:00 PM EST" },
  { day: "Sunday", hours: "Closed" },
];

const subjectOptions = [
  "Custom Web Development",
  "Mobile App Development",
  "AI Chatbots",
  "Business Automation",
  "UI/UX Design",
  "Cloud Solutions",
  "API Development",
  "Technical Consulting",
  "Maintenance & Support",
  "General Inquiry",
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type ToastType = "success" | "error" | null;

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!form.email.trim() || !validateEmail(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.subject) {
    errors.subject = "Please select a subject.";
  }
  if (!form.message.trim() || form.message.trim().length < 20) {
    errors.message = "Please describe your project in at least 20 characters.";
  }
  return errors;
}

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastType>(null);
  const [toastMessage, setToastMessage] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const showToast = (type: ToastType, message: string) => {
    setToast(type);
    setToastMessage(message);
    setTimeout(() => setToast(null), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setFocusedField(null);
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFocusedField(e.target.name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched: Record<string, boolean> = {
      name: true,
      email: true,
      subject: true,
      message: true,
    };
    setTouched(allTouched);
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast("error", "Please fix the errors above before submitting.");
      return;
    }

    setIsSubmitting(true);

    // EmailJS-ready: replace with real emailjs.sendForm() call
    await new Promise((resolve) => setTimeout(resolve, 1800));

    setIsSubmitting(false);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTouched({});
    setErrors({});
    showToast(
      "success",
      "Your message has been sent. We will get back to you within 24 hours."
    );
  };

  return (
    <main className="min-h-screen bg-[#0A0F1E] text-white overflow-x-hidden">
      {/* Toast */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              key="toast"
              variants={toastVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`flex items-start gap-3 px-5 py-4 rounded-2xl border shadow-[0_8px_32px_rgba(0,0,0,0.4)] pointer-events-auto ${
                toast === "success"
                  ? "bg-emerald-950/90 border-emerald-500/30 text-emerald-300"
                  : "bg-red-950/90 border-red-500/30 text-red-300"
              } backdrop-blur-xl`}
            >
              {toast === "success" ? (
                <CheckCircle size={20} className="shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
              )}
              <p className="text-sm leading-relaxed">{toastMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0D6EFD]/10 blur-[120px]" />
          <div className="absolute top-20 right-1/4 w-[300px] h-[300px] bg-[#00C6FF]/5 blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 text-[#00C6FF] text-xs font-semibold tracking-widest uppercase mb-6">
                <Mail size={12} />
                {t("contact.badge")}
              </span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance mb-6"
            >
              {t("contact.hero.title.line1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("contact.hero.title.accent")}
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto text-pretty"
            >
              {t("contact.hero.subtitle")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Two-Column Layout */}
      <section className="relative pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 xl:gap-16 items-start">

            {/* LEFT — Contact Details */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Contact Info Card */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)]">
                <h2 className="text-xl font-bold text-white mb-6">{t("contact.info.title")}</h2>
                <div className="space-y-5">
                  {/* Address */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center shrink-0 group-hover:bg-[#0D6EFD]/20 transition-colors duration-200">
                      <MapPin size={16} className="text-[#00C6FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-1">{t("contact.info.address.label")}</p>
                      <p className="text-white/80 text-sm leading-relaxed">{APP_ADDRESS}</p>
                    </div>
                  </div>
                  {/* Email */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center shrink-0 group-hover:bg-[#0D6EFD]/20 transition-colors duration-200">
                      <Mail size={16} className="text-[#00C6FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-1">{t("contact.info.email.label")}</p>
                      <a
                        href={`mailto:${APP_EMAIL}`}
                        className="text-white/80 text-sm hover:text-[#00C6FF] transition-colors duration-200"
                      >
                        {APP_EMAIL}
                      </a>
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center shrink-0 group-hover:bg-[#0D6EFD]/20 transition-colors duration-200">
                      <Phone size={16} className="text-[#00C6FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-1">{t("contact.info.phone.label")}</p>
                      <a
                        href={`tel:${APP_PHONE}`}
                        className="text-white/80 text-sm hover:text-[#00C6FF] transition-colors duration-200"
                      >
                        {APP_PHONE}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center">
                    <Clock size={16} className="text-[#00C6FF]" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{t("contact.hours.title")}</h2>
                </div>
                <div className="space-y-3">
                  {officeHours.map((item) => (
                    <div key={item.day} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-white/60 text-sm">{item.day}</span>
                      <span className={`text-sm font-medium ${item.hours === "Closed" ? "text-red-400/70" : "text-white/90"}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)]">
                <h2 className="text-xl font-bold text-white mb-5">{t("contact.social.title")}</h2>
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ icon: Icon, href, label, color }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 ${color} hover:border-[#0D6EFD]/40 hover:bg-[#0D6EFD]/10 transition-all duration-200`}
                    >
                      <Icon size={17} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] relative h-52 bg-[#0D1428]">
                <div className="absolute inset-0 bg-[url('/images/new-york-city-map-aerial.jpg')] bg-cover bg-center opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0D6EFD] flex items-center justify-center shadow-[0_0_20px_rgba(13,110,253,0.6)]">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-semibold text-sm">{APP_NAME}</p>
                    <p className="text-white/50 text-xs mt-0.5">350 Fifth Avenue, New York</p>
                  </div>
                </div>
                <div className="absolute bottom-3 right-3">
                  <a
                    href="https://maps.google.com/?q=350+Fifth+Avenue+New+York+NY"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D6EFD]/80 hover:bg-[#0D6EFD] text-white text-xs font-medium transition-colors duration-200"
                  >
                    {t("contact.map.directions")}
                    <ArrowRight size={11} />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT — Contact Form */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:col-span-3"
            >
              <div className="relative rounded-2xl bg-white/[0.03] border border-white/10 p-8 md:p-10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-16px_rgba(0,0,0,0.3)] overflow-hidden">
                {/* Subtle glow inside card */}
                <div className="absolute top-0 right-0 w-[300px] h-[200px] bg-[#0D6EFD]/5 blur-[60px] pointer-events-none" />

                <div className="relative">
                  <h2 className="text-2xl font-bold text-white mb-2">{t("contact.form.title")}</h2>
                  <p className="text-white/50 text-sm leading-relaxed mb-8">{t("contact.form.subtitle")}</p>

                  <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Name + Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="flex items-center gap-1.5 text-xs font-semibold text-white/60 uppercase tracking-wider">
                          <User size={11} />
                          {t("contact.form.name.label")}
                          <span className="text-[#0D6EFD]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={form.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            placeholder={t("contact.form.name.placeholder")}
                            className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-200 ${
                              errors.name && touched.name
                                ? "border-red-500/50 focus:border-red-500"
                                : focusedField === "name"
                                ? "border-[#0D6EFD]/60 bg-[#0D6EFD]/5"
                                : "border-white/10 hover:border-white/20"
                            }`}
                          />
                          {focusedField === "name" && (
                            <motion.div
                              variants={inputFocusVariants}
                              initial="hidden"
                              animate="visible"
                              className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] origin-left"
                            />
                          )}
                        </div>
                        <AnimatePresence>
                          {errors.name && touched.name && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="text-red-400 text-xs flex items-center gap-1"
                            >
                              <AlertCircle size={11} />
                              {errors.name}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="flex items-center gap-1.5 text-xs font-semibold text-white/60 uppercase tracking-wider">
                          <Mail size={11} />
                          {t("contact.form.email.label")}
                          <span className="text-[#0D6EFD]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            placeholder={t("contact.form.email.placeholder")}
                            className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-200 ${
                              errors.email && touched.email
                                ? "border-red-500/50 focus:border-red-500"
                                : focusedField === "email"
                                ? "border-[#0D6EFD]/60 bg-[#0D6EFD]/5"
                                : "border-white/10 hover:border-white/20"
                            }`}
                          />
                          {focusedField === "email" && (
                            <motion.div
                              variants={inputFocusVariants}
                              initial="hidden"
                              animate="visible"
                              className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] origin-left"
                            />
                          )}
                        </div>
                        <AnimatePresence>
                          {errors.email && touched.email && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="text-red-400 text-xs flex items-center gap-1"
                            >
                              <AlertCircle size={11} />
                              {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="flex items-center gap-1.5 text-xs font-semibold text-white/60 uppercase tracking-wider">
                        <FileText size={11} />
                        {t("contact.form.subject.label")}
                        <span className="text-[#0D6EFD]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="subject"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={handleFocus}
                          className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 appearance-none cursor-pointer ${
                            form.subject ? "text-white" : "text-white/25"
                          } ${
                            errors.subject && touched.subject
                              ? "border-red-500/50"
                              : focusedField === "subject"
                              ? "border-[#0D6EFD]/60 bg-[#0D6EFD]/5"
                              : "border-white/10 hover:border-white/20"
                          }`}
                          style={{ colorScheme: "dark" }}
                        >
                          <option value="" disabled className="bg-[#0A0F1E] text-white/40">
                            {t("contact.form.subject.placeholder")}
                          </option>
                          {subjectOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#0A0F1E] text-white">
                              {opt}
                            </option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        {focusedField === "subject" && (
                          <motion.div
                            variants={inputFocusVariants}
                            initial="hidden"
                            animate="visible"
                            className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] origin-left"
                          />
                        )}
                      </div>
                      <AnimatePresence>
                        {errors.subject && touched.subject && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="text-red-400 text-xs flex items-center gap-1"
                          >
                            <AlertCircle size={11} />
                            {errors.subject}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="flex items-center gap-1.5 text-xs font-semibold text-white/60 uppercase tracking-wider">
                        <MessageSquare size={11} />
                        {t("contact.form.message.label")}
                        <span className="text-[#0D6EFD]">*</span>
                      </label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          rows={6}
                          value={form.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={handleFocus}
                          placeholder={t("contact.form.message.placeholder")}
                          className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-200 resize-none ${
                            errors.message && touched.message
                              ? "border-red-500/50"
                              : focusedField === "message"
                              ? "border-[#0D6EFD]/60 bg-[#0D6EFD]/5"
                              : "border-white/10 hover:border-white/20"
                          }`}
                        />
                        {focusedField === "message" && (
                          <motion.div
                            variants={inputFocusVariants}
                            initial="hidden"
                            animate="visible"
                            className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] origin-left"
                          />
                        )}
                        <div className="absolute bottom-3 right-4 text-white/20 text-xs pointer-events-none">
                          {form.message.length} {t("contact.form.message.chars")}
                        </div>
                      </div>
                      <AnimatePresence>
                        {errors.message && touched.message && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="text-red-400 text-xs flex items-center gap-1"
                          >
                            <AlertCircle size={11} />
                            {errors.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02, y: isSubmitting ? 0 : -1 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      className="w-full relative flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0D6EFD] to-[#0A5FD8] hover:from-[#1a7aff] hover:to-[#0D6EFD] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_4px_20px_rgba(13,110,253,0.35)] hover:shadow-[0_6px_28px_rgba(13,110,253,0.5)] overflow-hidden group"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-[#00C6FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin w-4 h-4 text-white/80" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          <span>{t("contact.form.submit.sending")}</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>{t("contact.form.submit.label")}</span>
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-white/30 text-xs leading-relaxed">
                      {t("contact.form.privacy")}
                    </p>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative border-t border-white/5 py-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D6EFD]/5 via-transparent to-[#00C6FF]/5 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeInUp} className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">
              {t("contact.cta.eyebrow")}
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold text-white mb-4 text-balance">
              {t("contact.cta.title")}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-white/50 text-sm leading-relaxed max-w-xl mx-auto mb-8">
              {t("contact.cta.subtitle")}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${APP_EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D6EFD] hover:bg-[#1a7aff] text-white text-sm font-semibold transition-all duration-200 shadow-[0_4px_16px_rgba(13,110,253,0.3)] hover:shadow-[0_6px_24px_rgba(13,110,253,0.45)]"
              >
                <Mail size={14} />
                {APP_EMAIL}
              </a>
              <a
                href={`tel:${APP_PHONE}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white/80 hover:text-white text-sm font-semibold transition-all duration-200"
              >
                <Phone size={14} />
                {APP_PHONE}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}