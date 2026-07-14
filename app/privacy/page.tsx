"use client";

import { motion } from "framer-motion";
import { Shield, Eye, Lock, Database, UserCheck, Bell, Mail, ChevronRight } from 'lucide-react';
import Link from "next/link";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME, APP_EMAIL } from "@/lib/data";
import { useTranslations } from "next-intl";

const sections = [
  {
    id: "information-we-collect",
    icon: Database,
    title: "Information We Collect",
    content: [
      {
        subtitle: "Information You Provide Directly",
        body: "When you contact us, request a quote, or engage our services, we collect information you voluntarily provide. This includes your name, email address, phone number, company name, job title, and any project details or messages you share with us through our contact forms, email correspondence, or during onboarding.",
      },
      {
        subtitle: "Information Collected Automatically",
        body: "When you visit our website, we automatically collect certain technical information. This includes your IP address, browser type and version, operating system, referring URLs, pages visited, time spent on pages, and other diagnostic data. This information is collected through cookies and similar tracking technologies.",
      },
      {
        subtitle: "Information from Third Parties",
        body: "We may receive information about you from third-party sources such as business partners, analytics providers, and publicly available databases. We combine this information with data we collect directly to improve our services and communications.",
      },
    ],
  },
  {
    id: "how-we-use",
    icon: Eye,
    title: "How We Use Your Information",
    content: [
      {
        subtitle: "Service Delivery and Communication",
        body: "We use your information primarily to deliver the services you request, respond to inquiries, send project updates, and maintain our business relationship. This includes sending invoices, technical documentation, and support communications related to your engagement with us.",
      },
      {
        subtitle: "Improving Our Services",
        body: "We analyze usage patterns and feedback to improve our website, refine our service offerings, and develop new solutions. Aggregated and anonymized data helps us understand how visitors interact with our platform and where we can enhance the user experience.",
      },
      {
        subtitle: "Marketing and Updates",
        body: "With your consent, we may send you newsletters, product announcements, case studies, and industry insights. You can opt out of marketing communications at any time by clicking the unsubscribe link in any email or contacting us directly. We will never sell your contact information to third parties.",
      },
      {
        subtitle: "Legal and Compliance",
        body: "We may use your information to comply with applicable laws and regulations, enforce our terms of service, protect the rights and safety of our users and the public, and respond to lawful requests from government authorities.",
      },
    ],
  },
  {
    id: "data-sharing",
    icon: UserCheck,
    title: "How We Share Your Information",
    content: [
      {
        subtitle: "Service Providers and Partners",
        body: "We share information with trusted third-party service providers who assist us in operating our business — including cloud hosting providers (AWS, GCP, Azure), payment processors, email delivery services, and analytics platforms. These providers are contractually obligated to protect your data and may only use it to perform services on our behalf.",
      },
      {
        subtitle: "Business Transfers",
        body: "In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction. We will notify you via email or a prominent notice on our website before your information becomes subject to a different privacy policy.",
      },
      {
        subtitle: "Legal Requirements",
        body: "We may disclose your information if required to do so by law or in response to valid legal processes such as a court order, subpoena, or government request. We will make reasonable efforts to notify you of such disclosures unless prohibited by law.",
      },
    ],
  },
  {
    id: "data-security",
    icon: Lock,
    title: "Data Security",
    content: [
      {
        subtitle: "Technical Safeguards",
        body: "We implement industry-standard security measures to protect your personal information. This includes TLS/SSL encryption for data in transit, AES-256 encryption for data at rest, multi-factor authentication for internal systems, regular security audits, and penetration testing. Our infrastructure is hosted on SOC 2 Type II certified cloud platforms.",
      },
      {
        subtitle: "Organizational Measures",
        body: "Access to personal data is restricted to employees and contractors who need it to perform their job functions. All team members undergo security awareness training and are bound by confidentiality agreements. We maintain an incident response plan and will notify affected users promptly in the event of a data breach.",
      },
      {
        subtitle: "Retention Policy",
        body: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, maintain our business records, and comply with legal obligations. Client project data is retained for a minimum of seven years for accounting and legal purposes. You may request deletion of your data at any time, subject to these retention requirements.",
      },
    ],
  },
  {
    id: "your-rights",
    icon: Shield,
    title: "Your Rights and Choices",
    content: [
      {
        subtitle: "Access and Portability",
        body: "You have the right to request a copy of the personal information we hold about you. We will provide this information in a structured, commonly used, machine-readable format within 30 days of your request. There is no charge for a single access request per 12-month period.",
      },
      {
        subtitle: "Correction and Deletion",
        body: "You may request that we correct inaccurate or incomplete personal information, or delete your personal data entirely. We will honor deletion requests unless we are required to retain the information for legal, regulatory, or legitimate business purposes. We will inform you of any such limitations.",
      },
      {
        subtitle: "Opt-Out and Restriction",
        body: "You may opt out of marketing communications at any time. You also have the right to restrict or object to certain types of processing, including profiling for direct marketing purposes. To exercise any of these rights, please contact our privacy team at the address below.",
      },
    ],
  },
  {
    id: "cookies",
    icon: Bell,
    title: "Cookies and Tracking",
    content: [
      {
        subtitle: "Types of Cookies We Use",
        body: "We use essential cookies required for the website to function, performance cookies that help us understand how visitors use our site, and functional cookies that remember your preferences. We do not use advertising or cross-site tracking cookies. You can control cookie settings through your browser preferences.",
      },
      {
        subtitle: "Analytics",
        body: "We use privacy-respecting analytics tools to understand website traffic and user behavior. Analytics data is aggregated and anonymized where possible. We do not share individual-level analytics data with third parties for advertising purposes.",
      },
    ],
  },
];

const highlights = [
  { icon: Shield, label: "No data sold", description: "We never sell your personal information to third parties." },
  { icon: Lock, label: "Encrypted storage", description: "All data is encrypted at rest and in transit using industry standards." },
  { icon: Eye, label: "Transparent use", description: "We only use your data for the purposes described in this policy." },
  { icon: UserCheck, label: "Your control", description: "Request access, correction, or deletion of your data at any time." },
];

export default function PrivacyPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[#0A0F1E] text-white">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#0D6EFD]/10 blur-[120px]" />
          <div className="absolute top-20 right-1/4 w-[300px] h-[300px] bg-[#00C6FF]/5 blur-[100px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 text-[#00C6FF] text-sm font-medium mb-6">
              <Shield size={14} />
              <span>{t("privacy.badge")}</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 text-balance"
            >
              {t("privacy.hero.title")}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto mb-8 text-pretty"
            >
              {t("privacy.hero.subtitle")}
            </motion.p>

            <motion.p variants={fadeInUp} className="text-sm text-white/40">
              {t("privacy.hero.lastUpdated")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.label}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="flex flex-col items-start gap-3 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-[#0D6EFD]/30 hover:bg-[#0D6EFD]/5 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center text-[#00C6FF]">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                  <p className="text-white/50 text-xs leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Table of Contents + Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 items-start">

            {/* Sticky TOC */}
            <motion.aside
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:sticky lg:top-28"
            >
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">{t("privacy.toc.title")}</p>
                <nav className="flex flex-col gap-1">
                  {sections.map((sec, i) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                    >
                      <span className="text-[#0D6EFD] font-mono text-xs w-5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <span className="leading-snug">{sec.title}</span>
                      <ChevronRight size={12} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </nav>
              </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex flex-col gap-16">
              {sections.map((sec, sIdx) => (
                <motion.div
                  key={sec.id}
                  id={sec.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  className="scroll-mt-28"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-11 h-11 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center text-[#00C6FF] shrink-0">
                      <sec.icon size={20} />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#0D6EFD] mb-1 block">{String(sIdx + 1).padStart(2, "0")}</span>
                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{sec.title}</h2>
                    </div>
                  </div>

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="flex flex-col gap-6"
                  >
                    {(sec.content ?? []).map((block) => (
                      <motion.div
                        key={block.subtitle}
                        variants={fadeInUp}
                        className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-6 hover:border-white/10 transition-all duration-300"
                      >
                        <h3 className="text-base font-semibold text-white mb-3">{block.subtitle}</h3>
                        <p className="text-white/55 text-sm leading-relaxed">{block.body}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              ))}

              {/* Contact Section */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="rounded-2xl bg-gradient-to-br from-[#0D6EFD]/10 to-[#00C6FF]/5 border border-[#0D6EFD]/20 p-8"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#0D6EFD]/20 border border-[#0D6EFD]/30 flex items-center justify-center text-[#00C6FF] shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">{t("privacy.contact.title")}</h2>
                    <p className="text-white/55 text-sm leading-relaxed">{t("privacy.contact.body")}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={`mailto:${APP_EMAIL}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D6EFD] hover:bg-[#0D6EFD]/90 text-white text-sm font-semibold transition-all duration-200 hover:shadow-[0_0_24px_rgba(13,110,253,0.4)] active:scale-95"
                  >
                    <Mail size={15} />
                    {APP_EMAIL}
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-semibold transition-all duration-200 active:scale-95"
                  >
                    {t("privacy.contact.cta")}
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}