import { Button } from "@/components/ui/button";
import { ChevronRight, Layers, Megaphone, Palette, Video } from "lucide-react";
import { motion } from "motion/react";

const floatingIcons = [
  { icon: Palette, x: "15%", y: "20%", delay: 0, label: "palette" },
  { icon: Video, x: "75%", y: "15%", delay: 0.8, label: "video" },
  { icon: Layers, x: "80%", y: "65%", delay: 1.2, label: "layers" },
  { icon: Megaphone, x: "10%", y: "70%", delay: 0.5, label: "megaphone" },
];

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.08 0.02 240) 0%, oklch(0.10 0.025 250) 50%, oklch(0.07 0.02 235) 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.75 0.18 200) 1px, transparent 1px), linear-gradient(90deg, oklch(0.75 0.18 200) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large ambient glows */}
      <div
        className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.75 0.18 200) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-8"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.22 290) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[oklch(0.75_0.18_200/0.4)] bg-[oklch(0.75_0.18_200/0.08)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              <span className="text-cyan text-xs font-semibold uppercase tracking-widest">
                Digital Marketing Agency
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.05] tracking-tight"
            >
              ELEVATE YOUR <br />
              BRAND WITH <br />
              <span className="text-cyan">CREATIVE EDGE.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-body text-base md:text-lg max-w-[420px] leading-relaxed"
            >
              We craft stunning visuals, powerful branding, and data-driven
              campaigns that transform your business and captivate your
              audience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                type="button"
                data-ocid="hero.services.button"
                onClick={() => scrollTo("#services")}
                className="bg-[oklch(0.55_0.22_230)] hover:bg-[oklch(0.60_0.22_230)] text-white rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-wide shadow-cyan-glow transition-all duration-300"
              >
                Our Services
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
              <Button
                type="button"
                data-ocid="hero.get_quote.button"
                onClick={() => scrollTo("#contact")}
                variant="outline"
                className="border-border text-foreground hover:border-cyan hover:text-cyan rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-wide bg-transparent transition-all duration-300"
              >
                Get a Quote
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-8 pt-2"
            >
              {[
                { value: "200+", label: "Clients" },
                { value: "9", label: "Services" },
                { value: "5★", label: "Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black text-cyan">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Neon illustration panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Main panel */}
            <div
              className="relative w-full max-w-[480px] aspect-square rounded-3xl overflow-hidden"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 30%, oklch(0.75 0.18 200 / 0.2) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, oklch(0.55 0.22 290 / 0.25) 0%, transparent 60%), oklch(0.13 0.025 240)",
                border: "1px solid oklch(0.75 0.18 200 / 0.25)",
                boxShadow:
                  "0 0 60px oklch(0.75 0.18 200 / 0.15), 0 0 120px oklch(0.55 0.22 290 / 0.10), inset 0 1px 0 oklch(0.75 0.18 200 / 0.2)",
              }}
            >
              {/* Inner glows */}
              <div
                className="absolute top-[20%] left-[20%] w-[200px] h-[200px] rounded-full animate-neon-pulse"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.75 0.18 200 / 0.3) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute bottom-[15%] right-[15%] w-[160px] h-[160px] rounded-full animate-neon-pulse"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.55 0.22 290 / 0.35) 0%, transparent 70%)",
                  animationDelay: "1.5s",
                }}
              />
              <div
                className="absolute top-[50%] right-[30%] w-[120px] h-[120px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.70 0.20 310 / 0.25) 0%, transparent 70%)",
                }}
              />

              {/* CE Emblem center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Rotating ring */}
                  <div
                    className="absolute inset-[-24px] rounded-full border border-[oklch(0.75_0.18_200/0.3)] animate-rotate-slow"
                    style={{ borderStyle: "dashed" }}
                  />
                  <div
                    className="absolute inset-[-40px] rounded-full border border-[oklch(0.55_0.22_290/0.2)] animate-rotate-slow"
                    style={{
                      animationDirection: "reverse",
                      animationDuration: "30s",
                    }}
                  />
                  {/* Core */}
                  <div
                    className="w-28 h-28 rounded-2xl flex items-center justify-center relative animate-float"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.75 0.18 200 / 0.9), oklch(0.55 0.22 290 / 0.9))",
                      boxShadow:
                        "0 0 40px oklch(0.75 0.18 200 / 0.5), 0 0 80px oklch(0.55 0.22 290 / 0.3)",
                    }}
                  >
                    <span className="text-white font-black text-5xl tracking-tighter">
                      CE
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating icons */}
              {floatingIcons.map(({ icon: Icon, x, y, delay, label }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + delay }}
                  className="absolute"
                  style={{ left: x, top: y }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center animate-float-delay"
                    style={{
                      animationDelay: `${delay}s`,
                      background: "oklch(0.18 0.04 240 / 0.9)",
                      border: "1px solid oklch(0.75 0.18 200 / 0.4)",
                      boxShadow: "0 0 12px oklch(0.75 0.18 200 / 0.3)",
                    }}
                  >
                    <Icon size={18} className="text-cyan" />
                  </div>
                </motion.div>
              ))}

              {/* Grid lines overlay */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(oklch(0.75 0.18 200) 1px, transparent 1px), linear-gradient(90deg, oklch(0.75 0.18 200) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
