"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FileText, ChevronRight, Shield, AlertCircle, Scale, Lock, RefreshCw, Mail } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer } from "@/lib/motion";
import { APP_NAME, APP_EMAIL } from "@/lib/data";
import { useTranslations } from "next-intl";

const sections = [
  {
    id: "acceptance",
    icon: Scale,
    title: "Acceptance of Terms",
    content: [
      "By accessing or using the website, services, software, or any other offerings provided by Horizon Tech Solutions Ltd. (collectively, the \"Services\"), you agree to be bound by these Terms of Service (\"Terms\"). If you do not agree to these Terms, you may not access or use the Services.",
      "These Terms constitute a legally binding agreement between you (\"Client\" or \"User\") and Horizon Tech Solutions Ltd. (\"Company\", \"we\", \"us\", or \"our\"), a technology services company registered in New York, USA.",
      "We reserve the right to update or modify these Terms at any time. Continued use of the Services after any such changes constitutes your acceptance of the new Terms. We will make reasonable efforts to notify you of material changes via email or a prominent notice on our website.",
    ],
  },
  {
    id: "services",
    icon: FileText,
    title: "Services & Deliverables",
    content: [
      "Horizon Tech Solutions provides custom software development, mobile application development, AI-powered solutions, cloud infrastructure, UI/UX design, business automation, API development, technical consulting, and ongoing maintenance and support services.",
      "The specific scope, timeline, deliverables, and pricing for each engagement are defined in a separate Statement of Work (SOW) or Service Agreement signed by both parties. In the event of any conflict between these Terms and a signed SOW, the SOW shall take precedence.",
      "We reserve the right to subcontract portions of the work to qualified third-party professionals while maintaining full responsibility for the quality and delivery of the agreed deliverables.",
      "Timelines and milestones are estimates based on the information available at the time of agreement. Changes in project scope, delayed client feedback, or unforeseen technical challenges may affect delivery schedules. We will communicate any such changes promptly.",
    ],
  },
  {
    id: "intellectual-property",
    icon: Shield,
    title: "Intellectual Property",
    content: [
      "Upon full payment of all fees outlined in the applicable SOW, the Client receives full ownership of the custom code, designs, and deliverables created specifically for their project, excluding any pre-existing proprietary frameworks, libraries, or tools owned by Horizon Tech Solutions.",
      "Horizon Tech Solutions retains ownership of all proprietary methodologies, internal tools, reusable code libraries, frameworks, and know-how developed independently of any client engagement. These may be used in future projects without restriction.",
      "Third-party open-source components incorporated into deliverables remain subject to their respective open-source licenses. We will disclose any such components and their licenses upon request.",
      "The Client grants Horizon Tech Solutions a limited, non-exclusive license to use the Client's name, logo, and a general description of the project for portfolio and marketing purposes, unless the Client requests otherwise in writing.",
    ],
  },
  {
    id: "payment",
    icon: RefreshCw,
    title: "Payment & Billing",
    content: [
      "Payment terms are specified in each individual SOW or Service Agreement. Unless otherwise agreed, projects are billed on a milestone basis with an initial deposit of 30–50% required before work commences.",
      "Invoices are due within 14 calendar days of issuance. Late payments are subject to a monthly interest charge of 1.5% on the outstanding balance, or the maximum rate permitted by applicable law, whichever is lower.",
      "All fees are quoted in US Dollars (USD) unless otherwise specified. Clients are responsible for any applicable taxes, duties, or levies imposed by their local jurisdiction.",
      "Horizon Tech Solutions reserves the right to pause or suspend work on any project where payment is overdue by more than 21 days, without liability for any resulting delays.",
    ],
  },
  {
    id: "confidentiality",
    icon: Lock,
    title: "Confidentiality",
    content: [
      "Both parties agree to keep confidential any proprietary, sensitive, or non-public information disclosed during the course of the engagement (\"Confidential Information\"). This obligation survives the termination of any agreement.",
      "Confidential Information does not include information that is publicly available, independently developed by the receiving party, or disclosed with the prior written consent of the disclosing party.",
      "We implement industry-standard technical and organizational measures to protect client data and project information from unauthorized access, disclosure, or misuse.",
      "Upon termination of an engagement, each party will, upon request, return or securely destroy the other party's Confidential Information within 30 days.",
    ],
  },
  {
    id: "liability",
    icon: AlertCircle,
    title: "Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, Horizon Tech Solutions shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, goodwill, or business opportunities, arising from your use of the Services.",
      "Our total cumulative liability to you for any claims arising out of or related to these Terms or the Services shall not exceed the total fees paid by you to Horizon Tech Solutions in the three (3) months immediately preceding the event giving rise to the claim.",
      "We do not warrant that the Services will be uninterrupted, error-free, or completely secure. While we take every reasonable precaution, no software or system can be guaranteed to be entirely free of vulnerabilities.",
      "Some jurisdictions do not allow the exclusion or limitation of certain warranties or liabilities. In such cases, our liability will be limited to the greatest extent permitted by applicable law.",
    ],
  },
  {
    id: "termination",
    icon: RefreshCw,
    title: "Termination",
    content: [
      "Either party may terminate an engagement by providing 30 days written notice to the other party. Upon termination, the Client is responsible for payment of all work completed up to the termination date.",
      "Horizon Tech Solutions may terminate Services immediately and without notice if the Client breaches any material provision of these Terms or the applicable SOW, engages in fraudulent activity, or fails to make payment after a 21-day overdue period.",
      "Upon termination, we will deliver all completed work and work-in-progress to the Client, subject to receipt of all outstanding payments. Access to any hosted environments or managed services will be maintained for a transition period of up to 30 days.",
    ],
  },
  {
    id: "governing-law",
    icon: Scale,
    title: "Governing Law & Disputes",
    content: [
      "These Terms shall be governed by and construed in accordance with the laws of the State of New York, United States, without regard to its conflict of law provisions.",
      "Any disputes arising out of or relating to these Terms or the Services shall first be attempted to be resolved through good-faith negotiation between the parties. If negotiation fails, disputes shall be submitted to binding arbitration in New York, NY, in accordance with the rules of the American Arbitration Association.",
      "Notwithstanding the above, either party may seek injunctive or other equitable relief in any court of competent jurisdiction to prevent irreparable harm.",
    ],
  },
];

const tocItems = sections.map((s) => ({ id: s.id, title: s.title }));

export default function TermsPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[#0A0F1E] text-white">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-[#0D6EFD]/10 blur-[100px]" />
          <div className="absolute top-20 right-1/4 w-[300px] h-[200px] bg-[#00C6FF]/6 blur-[80px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 text-[#00C6FF] text-sm font-medium mb-6">
              <FileText size={14} />
              <span>Legal Document</span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4 text-balance"
            >
              Terms of Service
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-white/50 text-base leading-relaxed max-w-2xl mx-auto">
              Please read these terms carefully before engaging with {APP_NAME}. By using our services, you agree to the conditions outlined below.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-6 flex items-center justify-center gap-2 text-sm text-white/40">
              <span>Last updated:</span>
              <span className="text-white/60 font-medium">January 15, 2025</span>
              <span className="mx-2 text-white/20">|</span>
              <span>Effective:</span>
              <span className="text-white/60 font-medium">February 1, 2025</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 items-start">

            {/* Sticky Table of Contents */}
            <motion.aside
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="lg:sticky lg:top-28"
            >
              <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)]">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
                  Contents
                </p>
                <nav className="space-y-1">
                  {tocItems.map((item, i) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                    >
                      <span className="text-[#0D6EFD]/60 font-mono text-xs w-5 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                        {item.title}
                      </span>
                      <ChevronRight size={12} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#00C6FF]" />
                    </a>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-white/8">
                  <p className="text-xs text-white/30 leading-relaxed mb-3">
                    Questions about these terms?
                  </p>
                  <a
                    href={`mailto:${APP_EMAIL}`}
                    className="flex items-center gap-2 text-sm text-[#00C6FF] hover:text-white transition-colors duration-200"
                  >
                    <Mail size={13} />
                    <span className="truncate">{APP_EMAIL}</span>
                  </a>
                </div>
              </div>
            </motion.aside>

            {/* Sections */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-10"
            >
              {sections.map((section, idx) => {
                const Icon = section.icon;
                return (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    variants={fadeInUp}
                    className="scroll-mt-28 bg-white/[0.02] border border-white/8 rounded-2xl p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.15)] hover:border-white/12 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 flex items-center justify-center text-[#00C6FF]">
                        <Icon size={18} />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-[#0D6EFD]/60 uppercase tracking-widest">
                          Section {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-xl font-semibold text-white tracking-tight mt-0.5">
                          {section.title}
                        </h2>
                      </div>
                    </div>
                    <div className="space-y-4 pl-14">
                      {(section.content ?? []).map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-white/60 text-sm leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                );
              })}

              {/* Contact CTA */}
              <motion.div
                variants={fadeInUp}
                className="relative overflow-hidden rounded-2xl border border-[#0D6EFD]/25 bg-gradient-to-br from-[#0D6EFD]/10 via-[#0D6EFD]/5 to-transparent p-8"
              >
                <div className="absolute top-0 right-0 w-[300px] h-[200px] bg-[#00C6FF]/5 blur-[60px] pointer-events-none" />
                <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#0D6EFD]/20 border border-[#0D6EFD]/30 flex items-center justify-center text-[#00C6FF]">
                    <Mail size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      Have questions about these terms?
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Our legal and client success team is happy to clarify anything in this document. Reach out and we will respond within one business day.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D6EFD] hover:bg-[#0D6EFD]/90 text-white text-sm font-medium transition-all duration-200 hover:shadow-[0_0_20px_rgba(13,110,253,0.4)] active:scale-95"
                  >
                    Contact Us
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </motion.div>

              {/* Footer note */}
              <motion.div variants={fadeIn} className="text-center pt-4">
                <p className="text-white/30 text-xs leading-relaxed max-w-xl mx-auto">
                  These Terms of Service were last reviewed and updated on January 15, 2025. {APP_NAME} reserves the right to amend these terms at any time. Continued use of our services constitutes acceptance of any revised terms.
                </p>
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-white/30">
                  <Link href="/privacy" className="hover:text-[#00C6FF] transition-colors duration-200">
                    Privacy Policy
                  </Link>
                  <span className="text-white/15">|</span>
                  <Link href="/contact" className="hover:text-[#00C6FF] transition-colors duration-200">
                    Contact Us
                  </Link>
                  <span className="text-white/15">|</span>
                  <span>{APP_NAME}</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}