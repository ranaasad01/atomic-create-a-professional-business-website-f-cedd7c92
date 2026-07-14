"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Target, Eye, Rocket, Users, Shield, Zap, Heart, Award, ArrowRight, CheckCircle } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, slideInLeft, slideInRight, scaleIn } from "@/lib/motion";
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
import { useTranslations } from "next-intl";

const milestones = [
  {
    year: "2016",
    title: "Founded in New York",
    description:
      "Horizon Tech Solutions was established by a team of engineers and designers with a shared vision: make enterprise-grade software accessible to growing businesses.",
  },
  {
    year: "2018",
    title: "First 50 Clients",
    description:
      "Within two years we had delivered over 80 projects across fintech, healthtech, and e-commerce, earning our first industry recognition award.",
  },
  {
    year: "2020",
    title: "AI Practice Launched",
    description:
      "We built a dedicated AI and machine learning team, shipping our first generation of intelligent chatbots and predictive analytics tools for mid-market clients.",
  },
  {
    year: "2022",
    title: "Cloud Center of Excellence",
    description:
      "Achieved AWS Advanced Consulting Partner status and launched our Cloud Center of Excellence, helping clients migrate and modernize at scale.",
  },
  {
    year: "2023",
    title: "320+ Projects Delivered",
    description:
      "Crossed the milestone of 320 delivered projects and 150 active clients across 18 countries, with a 98% satisfaction rate.",
  },
  {
    year: "2024",
    title: "Expanding Globally",
    description:
      "Opened our second office and grew the team to 60+ engineers, designers, and strategists — continuing to push the frontier of what software can do for business.",
  },
];

const values = [
  {
    icon: Rocket,
    title: "Velocity with Purpose",
    description:
      "We move fast without cutting corners. Every sprint is focused on shipping real value, not just lines of code.",
  },
  {
    icon: Shield,
    title: "Security First",
    description:
      "Security is baked into every layer of our architecture — from code review to cloud configuration and beyond.",
  },
  {
    icon: Users,
    title: "True Partnership",
    description:
      "We embed ourselves in your team, align with your goals, and treat your product as if it were our own.",
  },
  {
    icon: Zap,
    title: "Relentless Innovation",
    description:
      "We stay ahead of the curve so you don't have to. Our team continuously explores emerging technologies to give clients a competitive edge.",
  },
  {
    icon: Heart,
    title: "Empathy in Design",
    description:
      "Great software starts with understanding people. We design every interface with the end user's experience at the center.",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    description:
      "From architecture decisions to pixel-level polish, we hold ourselves to the highest standard on every deliverable.",
  },
];

const teamHighlights = [
  { label: "Engineers & Designers", value: "60+" },
  { label: "Countries Served", value: "18" },
  { label: "Avg. Project Rating", value: "4.9/5" },
  { label: "Repeat Client Rate", value: "87%" },
];

const glowVariant: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function AboutPage() {
  const t = useTranslations();

  return (
    <main className="bg-[#0A0F1E] text-white overflow-hidden">
      {/* ── Hero Banner ─────────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-28 pb-20 overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#0D6EFD]/10 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[#00C6FF]/6 blur-[100px]" />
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

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6"
          >
            <motion.span
              variants={scaleIn}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/30 text-[#00C6FF] text-sm font-medium"
            >
              <CheckCircle size={14} />
              {t("about.hero.badge")}
            </motion.span>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance leading-tight"
            >
              {t("about.hero.title.line1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("about.hero.title.accent")}
              </span>{" "}
              {t("about.hero.title.line2")}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="max-w-2xl text-lg text-white/60 leading-relaxed text-pretty"
            >
              {t("about.hero.subtitle")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision Split ───────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text side */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-10"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/15 border border-[#0D6EFD]/30 flex items-center justify-center">
                    <Target size={18} className="text-[#00C6FF]" />
                  </div>
                  <span className="text-[#00C6FF] font-semibold text-sm uppercase tracking-widest">
                    {t("about.mission.label")}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                  {t("about.mission.title")}
                </h2>
                <p className="text-white/60 leading-relaxed text-lg">
                  {t("about.mission.body")}
                </p>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-[#0D6EFD]/30 via-white/10 to-transparent" />

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00C6FF]/10 border border-[#00C6FF]/20 flex items-center justify-center">
                    <Eye size={18} className="text-[#00C6FF]" />
                  </div>
                  <span className="text-[#00C6FF] font-semibold text-sm uppercase tracking-widest">
                    {t("about.vision.label")}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                  {t("about.vision.title")}
                </h2>
                <p className="text-white/60 leading-relaxed text-lg">
                  {t("about.vision.body")}
                </p>
              </div>
            </motion.div>

            {/* Illustration side */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative flex items-center justify-center"
            >
              {/* Outer glow ring */}
              <motion.div
                variants={glowVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative w-full max-w-md aspect-square"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#0D6EFD]/20 to-[#00C6FF]/10 blur-2xl" />
                <div className="relative w-full h-full rounded-3xl bg-[#0D1530] border border-white/8 overflow-hidden flex flex-col items-center justify-center gap-6 p-10 shadow-[0_8px_48px_rgba(13,110,253,0.15)]">
                  {/* Decorative rings */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-72 h-72 rounded-full border border-[#0D6EFD]/10" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-52 h-52 rounded-full border border-[#0D6EFD]/15" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-32 h-32 rounded-full border border-[#0D6EFD]/20" />
                  </div>

                  {/* Center icon */}
                  <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0D6EFD] to-[#00C6FF] flex items-center justify-center shadow-[0_0_40px_rgba(13,110,253,0.5)]">
                    <Rocket size={36} className="text-white" />
                  </div>

                  {/* Stats row */}
                  <div className="relative z-10 grid grid-cols-2 gap-4 w-full">
                    {teamHighlights.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col items-center gap-1 p-3 rounded-xl bg-white/4 border border-white/8"
                      >
                        <span className="text-xl font-bold text-white">
                          {item.value}
                        </span>
                        <span className="text-xs text-white/50 text-center leading-tight">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Timeline ────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#060B18] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0D6EFD]/5 blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col items-center gap-4 text-center mb-16"
          >
            <motion.span
              variants={scaleIn}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/30 text-[#00C6FF] text-sm font-medium"
            >
              {t("about.timeline.badge")}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold tracking-tight text-balance"
            >
              {t("about.timeline.title")}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-white/55 text-lg max-w-xl leading-relaxed"
            >
              {t("about.timeline.subtitle")}
            </motion.p>
          </motion.div>

          {/* Vertical timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#0D6EFD]/60 via-[#0D6EFD]/20 to-transparent md:-translate-x-1/2" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-12"
            >
              {milestones.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={item.year}
                    variants={fadeInUp}
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content card */}
                    <div
                      className={`flex-1 pl-14 md:pl-0 ${
                        isEven
                          ? "md:pr-12 md:text-right"
                          : "md:pl-12 md:text-left"
                      }`}
                    >
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="inline-block w-full md:max-w-sm p-5 rounded-2xl bg-[#0D1530] border border-white/8 shadow-[0_2px_16px_rgba(0,0,0,0.3)] hover:border-[#0D6EFD]/30 transition-colors duration-300"
                      >
                        <span className="inline-block px-3 py-1 rounded-full bg-[#0D6EFD]/15 text-[#00C6FF] text-xs font-bold tracking-widest mb-3">
                          {item.year}
                        </span>
                        <h3 className="text-white font-semibold text-lg mb-2">
                          {item.title}
                        </h3>
                        <p className="text-white/55 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    </div>

                    {/* Dot on line */}
                    <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-5 w-3 h-3 rounded-full bg-[#0D6EFD] border-2 border-[#00C6FF] shadow-[0_0_12px_rgba(13,110,253,0.7)] z-10" />

                    {/* Spacer for opposite side on desktop */}
                    <div className="hidden md:block flex-1" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values Grid ─────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col items-center gap-4 text-center mb-16"
          >
            <motion.span
              variants={scaleIn}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/30 text-[#00C6FF] text-sm font-medium"
            >
              {t("about.values.badge")}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold tracking-tight text-balance"
            >
              {t("about.values.title")}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-white/55 text-lg max-w-xl leading-relaxed"
            >
              {t("about.values.subtitle")}
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {values.map((val, idx) => {
              const Icon = val.icon;
              const isLarge = idx === 0 || idx === 5;
              return (
                <motion.div
                  key={val.title}
                  variants={scaleIn}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`group relative p-6 rounded-2xl bg-[#0D1530] border border-white/8 hover:border-[#0D6EFD]/40 shadow-[0_2px_16px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_32px_rgba(13,110,253,0.12)] transition-all duration-300 ${
                    isLarge ? "lg:col-span-1" : ""
                  }`}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0D6EFD]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative z-10 flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0D6EFD]/12 border border-[#0D6EFD]/25 flex items-center justify-center group-hover:bg-[#0D6EFD]/20 transition-colors duration-300">
                      <Icon size={22} className="text-[#00C6FF]" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-2">
                        {val.title}
                      </h3>
                      <p className="text-white/55 text-sm leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Strip ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1A3A] via-[#0A0F1E] to-[#060B18]" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#0D6EFD]/12 blur-[100px]" />
        </div>
        {/* Hairline border top */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0D6EFD]/40 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold tracking-tight text-balance"
            >
              {t("about.cta.title.line1")}{" "}
              <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
                {t("about.cta.title.accent")}
              </span>
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-white/60 text-lg max-w-xl leading-relaxed text-pretty"
            >
              {t("about.cta.subtitle")}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center gap-4 mt-2"
            >
              <Link href="/contact">
                <motion.span
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#0D6EFD] to-[#0A58CA] text-white font-semibold text-base shadow-[0_4px_24px_rgba(13,110,253,0.4)] hover:shadow-[0_6px_32px_rgba(13,110,253,0.55)] transition-shadow duration-300 cursor-pointer"
                >
                  {t("about.cta.button")}
                  <ArrowRight size={18} />
                </motion.span>
              </Link>

              <Link href="/services">
                <motion.span
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/12 text-white font-semibold text-base hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                >
                  {t("about.cta.secondary")}
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}