import {
  Fingerprint,
  GalleryHorizontal,
  Image,
  LayoutTemplate,
  Megaphone,
  Printer,
  Target,
  Users,
  Video,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Image,
    title: "Social Media Creatives",
    description:
      "Eye-catching graphics and visuals crafted for all social platforms to maximize engagement.",
  },
  {
    icon: Video,
    title: "Video Editing",
    description:
      "Professional video content with seamless edits, transitions, and effects for all your needs.",
  },
  {
    icon: Fingerprint,
    title: "Logo & Visiting Card",
    description:
      "Memorable brand identity designs and print-ready business cards that make lasting impressions.",
  },
  {
    icon: LayoutTemplate,
    title: "Thumbnail Design",
    description:
      "Click-worthy thumbnails that dramatically boost views and click-through rates.",
  },
  {
    icon: GalleryHorizontal,
    title: "Banners & Posters",
    description:
      "High-impact visuals for both digital campaigns and print media that grab attention.",
  },
  {
    icon: Target,
    title: "Meta Ads",
    description:
      "Performance-driven Facebook & Instagram ad creatives designed to convert and scale.",
  },
  {
    icon: Users,
    title: "Social Media Account Handling",
    description:
      "Complete management of your social presence — strategy, content, scheduling, and growth.",
  },
  {
    icon: Megaphone,
    title: "Branding & Promotions",
    description:
      "Full brand strategy, identity systems, and promotional campaigns that amplify your reach.",
  },
  {
    icon: Printer,
    title: "Digital Printing",
    description:
      "Quality print solutions for all your business needs — flyers, brochures, and more.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.12 0.02 240)" }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <span className="text-cyan text-xs font-semibold uppercase tracking-[0.2em]">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-black uppercase text-foreground">
            Our Services
          </h2>
          <p className="text-gray-body max-w-xl mx-auto">
            From visual design to digital strategy — we deliver everything your
            brand needs to thrive online.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          data-ocid="services.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                data-ocid={`services.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group rounded-xl p-6 border border-card transition-all duration-300 hover:shadow-card-hover hover:border-[oklch(0.75_0.18_200/0.4)] cursor-default"
                style={{ background: "oklch(0.14 0.025 240)" }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-cyan-glow"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.75 0.18 200 / 0.15), oklch(0.55 0.22 290 / 0.15))",
                    border: "1px solid oklch(0.75 0.18 200 / 0.3)",
                  }}
                >
                  <Icon
                    size={20}
                    className="text-cyan group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-foreground font-bold text-[15px] mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-body text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
