"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Globe as Facebook } from 'lucide-react';
import { navLinks, APP_NAME, APP_EMAIL, APP_PHONE, APP_ADDRESS } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { useTranslations } from "next-intl";

const footerServices = [
  { label: "Custom Web Development", href: "/services" },
  { label: "Mobile App Development", href: "/services" },
  { label: "AI Chatbots", href: "/services" },
  { label: "Business Automation", href: "/services" },
  { label: "Cloud Solutions", href: "/services" },
  { label: "Technical Consulting", href: "/services" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
];

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    type: string
  ) => {
    if (type === "anchor" && href.startsWith("#")) {
      if (pathname === "/") {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const getHref = (href: string, type: string) => {
    if (type === "anchor" && href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  };

  return (
    <footer className="relative bg-[#060B18] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#0D6EFD]/5 blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
        >
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#0D6EFD] to-[#00C6FF] opacity-90" />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#0D6EFD] to-[#00C6FF] blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center w-full h-full text-white font-bold text-sm">
                  H
                </span>
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                {t("footer.brand")}
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00C6FF] hover:border-[#0D6EFD]/40 hover:bg-[#0D6EFD]/10 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Navigation Column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              {t("footer.nav.title")}
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getHref(link.href, link.type)}
                    onClick={(e) => handleNavClick(e, link.href, link.type)}
                    className="text-white/50 hover:text-[#00C6FF] text-sm transition-colors duration-200"
                  >
                    {t(`nav.${link.label.toLowerCase()}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              {t("footer.services.title")}
            </h3>
            <ul className="space-y-3">
              {footerServices.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="text-white/50 hover:text-[#00C6FF] text-sm transition-colors duration-200"
                  >
                    {t(`footer.services.${s.label.toLowerCase().replace(/\s+/g, "_").replace(/\//g, "")}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              {t("footer.contact.title")}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-[#0D6EFD] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${APP_EMAIL}`}
                  className="text-white/50 hover:text-[#00C6FF] text-sm transition-colors duration-200 break-all"
                >
                  {APP_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-[#0D6EFD] mt-0.5 shrink-0" />
                <a
                  href={`tel:${APP_PHONE}`}
                  className="text-white/50 hover:text-[#00C6FF] text-sm transition-colors duration-200"
                >
                  {APP_PHONE}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#0D6EFD] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed">
                  {APP_ADDRESS}
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            {t("footer.copyright", { year: new Date().getFullYear(), brand: APP_NAME })}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-white/30 hover:text-white/60 text-xs transition-colors duration-200"
            >
              {t("footer.privacy")}
            </Link>
            <Link
              href="/terms"
              className="text-white/30 hover:text-white/60 text-xs transition-colors duration-200"
            >
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}