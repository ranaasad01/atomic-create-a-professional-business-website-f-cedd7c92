export const APP_NAME = "Horizon Tech Solutions";
export const APP_TAGLINE = "Build Smarter. Scale Faster. Grow Further.";
export const APP_EMAIL = "hello@horizontechsolutions.com";
export const APP_PHONE = "+1 (555) 420-8800";
export const APP_ADDRESS = "350 Fifth Avenue, New York, NY 10118";

export interface NavLink {
  label: string;
  href: string;
  type: "route" | "anchor";
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", type: "route" },
  { label: "About", href: "/about", type: "route" },
  { label: "Services", href: "/services", type: "route" },
  { label: "Contact", href: "/contact", type: "route" },
];

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: "web-dev",
    title: "Custom Web Development",
    description:
      "Pixel-perfect, performant web applications built with modern frameworks tailored to your business logic.",
    icon: "Layout",
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps for iOS and Android that deliver seamless user experiences.",
    icon: "Sparkles",
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbots",
    description:
      "Intelligent conversational agents powered by the latest LLMs to automate support and drive engagement.",
    icon: "Activity",
  },
  {
    id: "automation",
    title: "Business Automation",
    description:
      "End-to-end workflow automation that eliminates repetitive tasks and frees your team to focus on growth.",
    icon: "Settings",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description:
      "Research-driven design systems and interfaces that convert visitors into loyal customers.",
    icon: "Star",
  },
  {
    id: "cloud",
    title: "Cloud Solutions",
    description:
      "Scalable cloud architecture on AWS, GCP, or Azure — built for reliability, security, and cost efficiency.",
    icon: "Upload",
  },
  {
    id: "api",
    title: "API Development",
    description:
      "Robust RESTful and GraphQL APIs that power your integrations and connect your digital ecosystem.",
    icon: "GitBranch",
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    description:
      "Strategic technology guidance to help you choose the right stack, architecture, and roadmap.",
    icon: "FileText",
  },
  {
    id: "support",
    title: "Maintenance & Support",
    description:
      "Proactive monitoring, updates, and dedicated support so your products stay fast, secure, and reliable.",
    icon: "Bell",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 150, suffix: "+", label: "Clients Served" },
  { value: 320, suffix: "+", label: "Projects Delivered" },
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "CEO",
    company: "LaunchPad Ventures",
    quote:
      "Horizon Tech transformed our idea into a fully functional SaaS platform in under four months. Their team's technical depth and communication made the entire process smooth.",
    avatar: "https://m.media-amazon.com/images/S/pv-target-images/1c262c8abf41dee6aab44522dd1515a622c2d15744c1a7d1f95eb4879cec4712._SX300_.jpg",
  },
  {
    name: "James Okafor",
    role: "CTO",
    company: "Finova Group",
    quote:
      "The AI chatbot they built for us handles 70% of our customer queries automatically. Our support costs dropped significantly and customer satisfaction went up.",
    avatar: "https://achiya.org/wp-content/uploads/writers/james-okafor-4d4bc7.webp",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    company: "GrowthStack",
    quote:
      "From UI/UX design to cloud deployment, Horizon handled everything. The product they delivered exceeded our expectations and our users love it.",
    avatar: "https://upload.wikimedia.org/wikipedia/en/thumb/d/de/Priya_Sharma_%28fictional_character%29.jpg/250px-Priya_Sharma_%28fictional_character%29.jpg",
  },
];