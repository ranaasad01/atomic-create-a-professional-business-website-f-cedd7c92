"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { Layout, Sparkles, Activity, Settings, Star, Upload, GitBranch, FileText, Bell, ArrowRight, Check, ChevronRight, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslations } from "next-intl";
import {
  APP_NAME,
  APP_TAGLINE,
  APP_EMAIL,
  APP_PHONE,
  APP_ADDRESS,
  stats,
  testimonials,
  services,
} from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline data ────────────────────────────────────────────────────────────

const processSteps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We start by understanding your goals, users, and constraints. A clear roadmap is defined before a single line of code is written.",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description:
      "Our designers craft intuitive interfaces and interactive prototypes so you can validate the experience early.",
  },
  {
    number: "03",
    title: "Build & Iterate",
    description:
      "Agile sprints with weekly demos keep you in the loop. We ship fast, gather feedback, and refine continuously.",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "We handle deployment, monitoring, and post-launch support so your product grows without growing pains.",
  },
];

const whyChooseUs = [
  {
    title: "Full-Stack Expertise",
    description:
      "From frontend polish to backend architecture and cloud infrastructure, our team covers the entire stack.",
  },
  {
    title: "AI-Native Thinking",
    description:
      "We integrate AI capabilities thoughtfully — not as a gimmick, but as a genuine lever for business value.",
  },
  {
    title: "Startup Speed",
    description:
      "We move at the pace startups need. Lean processes, fast iterations, and no bureaucratic overhead.",
  },
  {
    title: "Transparent Communication",
    description:
      "Weekly updates, shared project boards, and a dedicated point of contact. You're never left guessing.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Every system we build is designed to handle 10x growth without a costly rewrite down the road.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We don't disappear after launch. Ongoing maintenance, feature development, and strategic advice are part of the deal.",
  },
];

const iconMap: Record<string, React.ElementType> = {
  Layout,
  Sparkles,
  Activity,
  Settings,
  Star,
  Upload,
  GitBranch,
  FileText,
  Bell,
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 text-[#00C6FF] text-xs font-semibold tracking-widest uppercase mb-4">
      {children}
    </span>
  );
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <motion.div
      variants={scaleIn}
      className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-[#0D6EFD]/30 hover:bg-[#0D6EFD]/5 transition-all duration-300"
    >
      <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">
        {value}
        <span className="text-[#00C6FF]">{suffix}</span>
      </span>
      <span className="mt-2 text-sm text-white/50 font-medium">{label}</span>
    </motion.div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const shouldReduceMotion = useReducedMotion();

  const motionProps = (variants: Variants) =>
    shouldReduceMotion
      ? {}
      : { variants, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  return (
    <main className="bg-[#0A0F1E] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[#0D6EFD]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-[#00C6FF]/5 rounded-full blur-[100px]" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col"
            >
              <motion.div variants={shouldReduceMotion ? undefined : fadeInUp}>
                <SectionLabel>
                  <Sparkles size={12} />
                  {t("hero.eyebrow")}
                </SectionLabel>
              </motion.div>

              <motion.h1
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-balance mb-6"
              >
                {t("hero.headline1")}{" "}
                <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                  {t("hero.headline2")}
                </span>{" "}
                {t("hero.headline3")}
              </motion.h1>

              <motion.p
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg text-pretty"
              >
                {t("hero.subtext")}
              </motion.p>

              <motion.div
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0D6EFD] to-[#0099CC] text-white font-semibold text-sm shadow-[0_0_32px_rgba(13,110,253,0.35)] hover:shadow-[0_0_48px_rgba(13,110,253,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  {t("hero.cta_primary")}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white/80 font-semibold text-sm hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                >
                  {t("hero.cta_secondary")}
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="mt-12 flex flex-wrap items-center gap-6"
              >
                {[
                  t("hero.badge1"),
                  t("hero.badge2"),
                  t("hero.badge3"),
                ].map((badge) => (
                  <span key={badge} className="flex items-center gap-2 text-sm text-white/50">
                    <Check size={14} className="text-[#00C6FF]" />
                    {badge}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: visual card stack */}
            <motion.div
              variants={shouldReduceMotion ? undefined : slideInRight}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:flex items-center justify-center"
            >
              {/* Main card */}
              <div className="relative w-full max-w-md">
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
                  <img
                    src="https://horizontech.biz/assets/images/og-imagen.jpg"
                    alt="Horizon Tech Solutions team building software"
                    className="w-full h-72 object-cover"
                  />
                  <div className="bg-[#0D1526] p-6">
                    <p className="text-xs text-[#00C6FF] font-semibold tracking-widest uppercase mb-2">
                      {t("hero.card_label")}
                    </p>
                    <p className="text-white font-semibold text-lg leading-snug">
                      {t("hero.card_title")}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0D6EFD] to-[#00C6FF] border-2 border-[#0D1526] flex items-center justify-center text-xs font-bold text-white"
                          >
                            {["S", "J", "P"][i - 1]}
                          </div>
                        ))}
                      </div>
                      <span className="text-white/50 text-sm">{t("hero.card_sub")}</span>
                    </div>
                  </div>
                </div>

                {/* Floating stat badge */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-8 bg-[#0D1526] border border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <p className="text-3xl font-bold text-white">
                    320<span className="text-[#00C6FF]">+</span>
                  </p>
                  <p className="text-xs text-white/50 mt-0.5">{t("hero.float_label")}</p>
                </motion.div>

                {/* Floating tech badge */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-6 -left-8 bg-[#0D1526] border border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-sm font-semibold text-white">{t("hero.float2_label")}</p>
                  </div>
                  <p className="text-xs text-white/50 mt-0.5">{t("hero.float2_sub")}</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section className="py-16 border-y border-white/[0.06] bg-[#060B18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center mb-16"
          >
            <SectionLabel>{t("services.eyebrow")}</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-4">
              {t("services.heading1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("services.heading2")}
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto leading-relaxed text-pretty">
              {t("services.subtext")}
            </p>
          </motion.div>

          {/* Bento-style grid */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {services.map((service, idx) => {
              const Icon = iconMap[service.icon] ?? Layout;
              const isFeatured = idx === 0 || idx === 4;
              return (
                <motion.div
                  key={service.id}
                  variants={shouldReduceMotion ? undefined : fadeInUp}
                  whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className={`group relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 hover:border-[#0D6EFD]/30 hover:bg-[#0D6EFD]/5 transition-all duration-300 cursor-default ${
                    isFeatured ? "lg:col-span-1 ring-1 ring-[#0D6EFD]/20" : ""
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0D6EFD]/60 to-transparent rounded-t-2xl" />
                  )}
                  <div className="w-11 h-11 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center mb-4 group-hover:bg-[#0D6EFD]/20 transition-colors duration-300">
                    <Icon size={20} className="text-[#00C6FF]" />
                  </div>
                  <h3 className="font-semibold text-white mb-2 text-base">{service.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-[#00C6FF] text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {t("services.learn_more")} <ChevronRight size={12} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            {...motionProps(fadeInUp)}
            className="mt-12 text-center"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white/80 font-semibold text-sm hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
            >
              {t("services.view_all")} <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#060B18] relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0D6EFD]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: image */}
            <motion.div
              variants={shouldReduceMotion ? undefined : slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
                <img
                  src="https://www.techhorizone.com/wp-content/uploads/2025/07/Teamwork.jpg"
                  alt="Horizon Tech team collaborating on a project"
                  className="w-full h-96 object-cover"
                />
              </div>
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#0A0F1E]/90 backdrop-blur-xl border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/20 flex items-center justify-center">
                    <Star size={18} className="text-[#00C6FF]" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t("why.card_title")}</p>
                    <p className="text-white/50 text-xs">{t("why.card_sub")}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="text-white/50 text-xs ml-2 self-center">{t("why.card_rating")}</span>
                </div>
              </div>
            </motion.div>

            {/* Right: reasons */}
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={shouldReduceMotion ? undefined : fadeInUp}>
                <SectionLabel>{t("why.eyebrow")}</SectionLabel>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-4">
                  {t("why.heading1")}{" "}
                  <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                    {t("why.heading2")}
                  </span>
                </h2>
                <p className="text-white/50 leading-relaxed mb-10 text-pretty">
                  {t("why.subtext")}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={shouldReduceMotion ? undefined : fadeInUp}
                    className="flex gap-3"
                  >
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-[#0D6EFD]/20 border border-[#0D6EFD]/30 flex items-center justify-center flex-shrink-0">
                      <Check size={11} className="text-[#00C6FF]" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                      <p className="text-white/50 text-xs leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={shouldReduceMotion ? undefined : fadeInUp} className="mt-10">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-[#00C6FF] font-semibold text-sm hover:gap-3 transition-all duration-200"
                >
                  {t("why.cta")} <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────────── */}
      <section id="process" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center mb-16"
          >
            <SectionLabel>{t("process.eyebrow")}</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-4">
              {t("process.heading1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("process.heading2")}
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto leading-relaxed text-pretty">
              {t("process.subtext")}
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="relative group"
              >
                {/* Connector line */}
                {idx < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-[#0D6EFD]/30 to-transparent z-10 -translate-y-1/2" />
                )}
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 h-full hover:border-[#0D6EFD]/30 hover:bg-[#0D6EFD]/5 transition-all duration-300">
                  <span className="text-5xl font-bold text-[#0D6EFD]/20 leading-none block mb-4">
                    {step.number}
                  </span>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-24 md:py-32 bg-[#060B18] relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#0D6EFD]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center mb-16"
          >
            <SectionLabel>{t("testimonials.eyebrow")}</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-4">
              {t("testimonials.heading1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("testimonials.heading2")}
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.name}
                variants={shouldReduceMotion ? undefined : scaleIn}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                transition={{ duration: 0.25 }}
                className={`rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 flex flex-col hover:border-[#0D6EFD]/30 hover:bg-[#0D6EFD]/5 transition-all duration-300 ${
                  idx === 1 ? "md:mt-8" : ""
                }`}
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={13} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.07]">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-white/40 text-xs">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0D6EFD]/10 via-transparent to-[#00C6FF]/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#0D6EFD]/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={shouldReduceMotion ? undefined : fadeInUp}>
              <SectionLabel>{t("cta.eyebrow")}</SectionLabel>
            </motion.div>
            <motion.h2
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="text-4xl md:text-6xl font-bold tracking-tight text-balance mb-6"
            >
              {t("cta.heading1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("cta.heading2")}
              </span>
            </motion.h2>
            <motion.p
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="text-white/50 text-lg leading-relaxed mb-10 max-w-2xl mx-auto text-pretty"
            >
              {t("cta.subtext")}
            </motion.p>
            <motion.div
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#0D6EFD] to-[#0099CC] text-white font-semibold shadow-[0_0_40px_rgba(13,110,253,0.4)] hover:shadow-[0_0_60px_rgba(13,110,253,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                {t("cta.button_primary")}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <a
                href={`mailto:${APP_EMAIL}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white/80 font-semibold hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
              >
                <Mail size={16} />
                {t("cta.button_secondary")}
              </a>
            </motion.div>

            {/* Contact info strip */}
            <motion.div
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="mt-14 flex flex-wrap justify-center gap-8 text-sm text-white/40"
            >
              <a href={`tel:${APP_PHONE}`} className="flex items-center gap-2 hover:text-white/70 transition-colors duration-200">
                <Phone size={14} className="text-[#00C6FF]" />
                {APP_PHONE}
              </a>
              <a href={`mailto:${APP_EMAIL}`} className="flex items-center gap-2 hover:text-white/70 transition-colors duration-200">
                <Mail size={14} className="text-[#00C6FF]" />
                {APP_EMAIL}
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#00C6FF]" />
                {APP_ADDRESS}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}