"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Layout, Sparkles, Activity, Settings, Star, Upload, GitBranch, FileText, Bell, ChevronRight, ArrowRight, Check } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Inline data ────────────────────────────────────────────────────────────

const categories = [
  { id: "all", label: "All Services" },
  { id: "development", label: "Development" },
  { id: "ai", label: "AI & Automation" },
  { id: "design", label: "Design" },
  { id: "cloud", label: "Cloud & Infra" },
  { id: "consulting", label: "Consulting" },
];

interface ServiceItem {
  id: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  icon: React.ElementType;
  accent: string;
  glow: string;
}

const serviceItems: ServiceItem[] = [
  {
    id: "web-dev",
    category: "development",
    title: "Custom Web Development",
    tagline: "Pixel-perfect. Production-ready.",
    description:
      "We build high-performance web applications from the ground up using modern frameworks like Next.js, React, and Node.js. Every line of code is written to your business logic, not a template.",
    bullets: [
      "Full-stack Next.js & React applications",
      "RESTful & GraphQL API integration",
      "Performance-optimized, SEO-ready builds",
      "Scalable architecture from day one",
    ],
    icon: Layout,
    accent: "from-[#0D6EFD] to-[#00C6FF]",
    glow: "rgba(13,110,253,0.18)",
  },
  {
    id: "mobile-dev",
    category: "development",
    title: "Mobile App Development",
    tagline: "iOS & Android. One codebase.",
    description:
      "Native-quality mobile experiences built with React Native and Flutter. We handle everything from concept to App Store submission, ensuring your app delights users on every device.",
    bullets: [
      "Cross-platform iOS & Android apps",
      "Offline-first architecture",
      "Push notifications & deep linking",
      "App Store & Play Store submission",
    ],
    icon: Sparkles,
    accent: "from-[#7C3AED] to-[#A78BFA]",
    glow: "rgba(124,58,237,0.18)",
  },
  {
    id: "ai-chatbots",
    category: "ai",
    title: "AI Chatbots",
    tagline: "Automate support. Delight customers.",
    description:
      "Intelligent conversational agents powered by GPT-4, Claude, and custom fine-tuned models. Our chatbots integrate with your CRM, knowledge base, and workflows to resolve queries instantly.",
    bullets: [
      "LLM-powered natural language understanding",
      "CRM & helpdesk integrations",
      "Multi-channel: web, WhatsApp, Slack",
      "Analytics dashboard & continuous learning",
    ],
    icon: Activity,
    accent: "from-[#059669] to-[#34D399]",
    glow: "rgba(5,150,105,0.18)",
  },
  {
    id: "automation",
    category: "ai",
    title: "Business Automation",
    tagline: "Eliminate repetition. Accelerate growth.",
    description:
      "End-to-end workflow automation using n8n, Zapier, and custom-built pipelines. We map your processes, identify bottlenecks, and deploy automations that save hundreds of hours per month.",
    bullets: [
      "Process mapping & bottleneck analysis",
      "No-code & custom automation pipelines",
      "ERP, CRM & third-party integrations",
      "Real-time monitoring & alerting",
    ],
    icon: Settings,
    accent: "from-[#D97706] to-[#FCD34D]",
    glow: "rgba(217,119,6,0.18)",
  },
  {
    id: "uiux",
    category: "design",
    title: "UI/UX Design",
    tagline: "Research-driven. Conversion-focused.",
    description:
      "We craft design systems and interfaces grounded in user research and behavioral data. From wireframes to polished Figma prototypes, every pixel serves a purpose.",
    bullets: [
      "User research & journey mapping",
      "Wireframing & interactive prototypes",
      "Design systems & component libraries",
      "Usability testing & iteration",
    ],
    icon: Star,
    accent: "from-[#DB2777] to-[#F472B6]",
    glow: "rgba(219,39,119,0.18)",
  },
  {
    id: "cloud",
    category: "cloud",
    title: "Cloud Solutions",
    tagline: "Reliable. Secure. Cost-efficient.",
    description:
      "Scalable cloud infrastructure on AWS, GCP, and Azure. We architect, migrate, and manage your cloud environment with a focus on uptime, security, and cost optimization.",
    bullets: [
      "Multi-cloud architecture & migration",
      "Kubernetes & containerized deployments",
      "CI/CD pipeline setup & management",
      "Cost audits & FinOps optimization",
    ],
    icon: Upload,
    accent: "from-[#0891B2] to-[#67E8F9]",
    glow: "rgba(8,145,178,0.18)",
  },
  {
    id: "api",
    category: "development",
    title: "API Development",
    tagline: "Connect everything. Break nothing.",
    description:
      "Robust, well-documented RESTful and GraphQL APIs that power your integrations. We follow OpenAPI standards and build with security, versioning, and rate-limiting from the start.",
    bullets: [
      "RESTful & GraphQL API design",
      "OpenAPI / Swagger documentation",
      "OAuth 2.0 & JWT authentication",
      "Rate limiting, caching & monitoring",
    ],
    icon: GitBranch,
    accent: "from-[#0D6EFD] to-[#7C3AED]",
    glow: "rgba(13,110,253,0.15)",
  },
  {
    id: "consulting",
    category: "consulting",
    title: "Technical Consulting",
    tagline: "Strategy before code.",
    description:
      "Senior engineers and architects who help you make the right technology decisions. We review your current stack, define your roadmap, and guide your team through complex technical challenges.",
    bullets: [
      "Architecture reviews & audits",
      "Technology stack selection",
      "Engineering team mentorship",
      "Roadmap planning & sprint facilitation",
    ],
    icon: FileText,
    accent: "from-[#7C3AED] to-[#0D6EFD]",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    id: "support",
    category: "consulting",
    title: "Maintenance & Support",
    tagline: "Always on. Always improving.",
    description:
      "Proactive monitoring, security patching, and dedicated support plans that keep your products fast, secure, and reliable. We treat your product like our own.",
    bullets: [
      "24/7 uptime monitoring & alerting",
      "Security patches & dependency updates",
      "Monthly performance reports",
      "Dedicated Slack channel & SLA guarantee",
    ],
    icon: Bell,
    accent: "from-[#059669] to-[#0D6EFD]",
    glow: "rgba(5,150,105,0.15)",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

const tabBarVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

function ServiceCard({ service }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      variants={cardVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: hovered
          ? `0 0 40px ${service.glow}, 0 8px 32px rgba(0,0,0,0.3)`
          : "0 2px 16px rgba(0,0,0,0.2)",
        transition: "box-shadow 0.35s ease",
      }}
    >
      {/* Glow overlay on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        style={{
          background: `radial-gradient(ellipse at 30% 20%, ${service.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Backdrop blur layer */}
      <div className="absolute inset-0 backdrop-blur-sm pointer-events-none" />

      <div className="relative p-7 flex flex-col h-full min-h-[340px]">
        {/* Icon */}
        <div className="mb-5">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center shadow-lg`}
          >
            <Icon size={22} className="text-white" />
          </div>
        </div>

        {/* Title & tagline */}
        <div className="mb-3">
          <h3 className="text-white font-semibold text-lg tracking-tight leading-snug mb-1">
            {service.title}
          </h3>
          <p
            className={`text-sm font-medium bg-gradient-to-r ${service.accent} bg-clip-text text-transparent`}
          >
            {service.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="text-white/55 text-sm leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Hover-reveal bullets */}
        <AnimatePresence>
          {hovered && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="space-y-2 mb-5 overflow-hidden"
            >
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-sm text-white/70">
                  <Check size={14} className="text-[#00C6FF] mt-0.5 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Learn More link */}
        <div className="mt-auto">
          <motion.div
            animate={{ x: hovered ? 4 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-1.5 text-sm font-medium text-[#00C6FF] group-hover:text-white transition-colors duration-200"
          >
            <span>Learn More</span>
            <ChevronRight size={15} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? serviceItems
      : serviceItems.filter((s) => s.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#0A0F1E] text-white overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#0D6EFD]/10 blur-[120px]" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-[#7C3AED]/8 blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/25 text-[#00C6FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00C6FF] animate-pulse" />
            {t("services.badge")}
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance mb-6"
          >
            {t("services.hero.title.line1")}{" "}
            <span className="bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] bg-clip-text text-transparent">
              {t("services.hero.title.accent")}
            </span>{" "}
            {t("services.hero.title.line2")}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="max-w-2xl mx-auto text-white/55 text-lg leading-relaxed text-pretty"
          >
            {t("services.hero.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* ── Category Tab Bar ── */}
      <section className="sticky top-16 md:top-20 z-30 bg-[#0A0F1E]/80 backdrop-blur-xl border-b border-white/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={tabBarVariants}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-none"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD] ${
                  activeCategory === cat.id
                    ? "bg-[#0D6EFD] text-white shadow-[0_0_16px_rgba(13,110,253,0.4)]"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                {t(`services.category.${cat.id}`)}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-white/30 text-sm">
              {t("services.empty")}
            </div>
          )}
        </div>
      </section>

      {/* ── Process Strip ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {t("services.process.title")}
            </h2>
            <p className="text-white/50 max-w-xl mx-auto text-base leading-relaxed">
              {t("services.process.subtitle")}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                step: "01",
                title: t("services.process.step1.title"),
                desc: t("services.process.step1.desc"),
              },
              {
                step: "02",
                title: t("services.process.step2.title"),
                desc: t("services.process.step2.desc"),
              },
              {
                step: "03",
                title: t("services.process.step3.title"),
                desc: t("services.process.step3.desc"),
              },
              {
                step: "04",
                title: t("services.process.step4.title"),
                desc: t("services.process.step4.desc"),
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={scaleIn}
                className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-[#0D6EFD]/30 hover:bg-white/[0.05] transition-all duration-300"
              >
                <span className="block text-5xl font-black text-white/5 leading-none mb-4 select-none">
                  {item.step}
                </span>
                <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative rounded-3xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(13,110,253,0.18) 0%, rgba(0,198,255,0.10) 50%, rgba(124,58,237,0.15) 100%)",
              border: "1px solid rgba(13,110,253,0.25)",
              boxShadow:
                "0 0 80px rgba(13,110,253,0.12), 0 8px 40px rgba(0,0,0,0.3)",
            }}
          >
            {/* Glow blobs */}
            <div className="absolute top-0 left-1/4 w-[300px] h-[200px] bg-[#0D6EFD]/15 blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[300px] h-[200px] bg-[#7C3AED]/12 blur-[80px] pointer-events-none" />

            <div className="relative px-8 py-14 sm:px-14 sm:py-16 text-center">
              <motion.p
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-[#00C6FF] text-xs font-semibold tracking-widest uppercase mb-4"
              >
                {t("services.cta.eyebrow")}
              </motion.p>

              <motion.h2
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance mb-5"
              >
                {t("services.cta.title")}
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-white/55 text-base leading-relaxed max-w-xl mx-auto mb-10"
              >
                {t("services.cta.subtitle")}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0D6EFD] to-[#00C6FF] text-white font-semibold text-sm shadow-[0_0_24px_rgba(13,110,253,0.45)] hover:shadow-[0_0_36px_rgba(13,110,253,0.65)] transition-all duration-300 hover:scale-[1.03]"
                >
                  {t("services.cta.primary")}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white/80 font-semibold text-sm hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                >
                  {t("services.cta.secondary")}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}