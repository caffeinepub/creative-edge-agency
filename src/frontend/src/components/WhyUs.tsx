import { BadgeDollarSign, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

const reasons = [
  {
    icon: Sparkles,
    title: "Creative Excellence",
    description:
      "Our team of passionate designers and strategists create unique, boundary-pushing work that makes your brand truly stand out in a crowded marketplace.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "We respect your deadlines. Our streamlined workflow ensures rapid delivery without ever compromising on quality — so you're always ready on time.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Pricing",
    description:
      "Premium quality doesn't have to mean premium prices. We offer competitive rates and flexible packages designed to fit any budget.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.09 0.02 240) 0%, oklch(0.11 0.02 245) 100%)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.06]"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.75 0.18 200) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <span className="text-cyan text-xs font-semibold uppercase tracking-[0.2em]">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-black uppercase text-foreground">
            The Creative Edge Difference
          </h2>
          <p className="text-gray-body max-w-xl mx-auto">
            We're not just another agency. Here's what sets us apart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center space-y-4"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.75 0.18 200 / 0.2), oklch(0.55 0.22 290 / 0.2))",
                    border: "1px solid oklch(0.75 0.18 200 / 0.35)",
                    boxShadow: "0 0 24px oklch(0.75 0.18 200 / 0.15)",
                  }}
                >
                  <Icon size={28} className="text-cyan" />
                </div>
                <h3 className="text-foreground font-bold text-xl">
                  {reason.title}
                </h3>
                <p className="text-gray-body text-sm leading-relaxed max-w-xs mx-auto">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
