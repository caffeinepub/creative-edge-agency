import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Service, useSubmitForm } from "../hooks/useQueries";

const serviceOptions = [
  { value: Service.socialMediaCreatives, label: "Social Media Creatives" },
  { value: Service.videoEditing, label: "Video Editing" },
  { value: Service.logoAndVisitingCard, label: "Logo & Visiting Card" },
  { value: Service.thumbnailDesign, label: "Thumbnail Design" },
  { value: Service.bannersPosters, label: "Banners & Posters" },
  { value: Service.metaAds, label: "Meta Ads" },
  {
    value: Service.socialMediaAccountHandling,
    label: "Social Media Account Handling",
  },
  { value: Service.brandingPromotions, label: "Branding & Promotions" },
  { value: Service.digitalPrinting, label: "Digital Printing" },
];

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "" as Service | "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending } = useSubmitForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.service) {
      toast.error("Please select a service.");
      return;
    }
    try {
      await mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: form.service as Service,
        message: form.message,
      });
      setSubmitted(true);
      toast.success("Your message has been sent! We'll be in touch soon.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.12 0.02 240)" }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <span className="text-cyan text-xs font-semibold uppercase tracking-[0.2em]">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-black uppercase text-foreground">
            Request a Quote
          </h2>
          <p className="text-gray-body max-w-xl mx-auto">
            Ready to elevate your brand? Fill out the form and we'll get back to
            you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-foreground font-bold text-lg mb-2">
                Contact Details
              </h3>
              <p className="text-gray-body text-sm">
                Reach out directly or use the form to connect with our team.
              </p>
            </div>

            {[
              {
                icon: Phone,
                label: "Phone",
                value: "+91 63636 74729",
              },
              {
                icon: Mail,
                label: "Email",
                value: "creativeedge05hs@gmail.com",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Near Guru Theatre, Hassan, Karnataka",
              },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "oklch(0.75 0.18 200 / 0.12)",
                    border: "1px solid oklch(0.75 0.18 200 / 0.3)",
                  }}
                >
                  <Icon size={18} className="text-cyan" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">
                    {label}
                  </div>
                  <div className="text-foreground text-sm font-medium">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <div
              className="rounded-2xl p-6 md:p-8 border border-card"
              style={{ background: "oklch(0.14 0.025 240)" }}
            >
              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center justify-center py-12 space-y-4 text-center"
                >
                  <CheckCircle2 size={56} className="text-cyan" />
                  <h3 className="text-xl font-bold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="text-gray-body text-sm max-w-xs">
                    Thank you for reaching out. Our team will contact you within
                    24 hours.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="border-border hover:border-cyan hover:text-cyan mt-2"
                  >
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-xs uppercase tracking-widest text-muted-foreground"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        data-ocid="contact.name.input"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        required
                        className="bg-input border-border focus:border-cyan focus-visible:ring-0 placeholder:text-muted-foreground"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-xs uppercase tracking-widest text-muted-foreground"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        data-ocid="contact.email.input"
                        type="email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        required
                        className="bg-input border-border focus:border-cyan focus-visible:ring-0 placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="phone"
                        className="text-xs uppercase tracking-widest text-muted-foreground"
                      >
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        data-ocid="contact.phone.input"
                        placeholder="+91 63636 74729"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        className="bg-input border-border focus:border-cyan focus-visible:ring-0 placeholder:text-muted-foreground"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs uppercase tracking-widest text-muted-foreground">
                        Service
                      </Label>
                      <Select
                        value={form.service}
                        onValueChange={(v) =>
                          setForm((f) => ({ ...f, service: v as Service }))
                        }
                      >
                        <SelectTrigger
                          data-ocid="contact.service.select"
                          className="bg-input border-border focus:border-cyan"
                        >
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent
                          className="border-card"
                          style={{ background: "oklch(0.14 0.025 240)" }}
                        >
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.message.textarea"
                      placeholder="Tell us about your project..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      rows={4}
                      required
                      className="bg-input border-border focus:border-cyan focus-visible:ring-0 placeholder:text-muted-foreground resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={isPending}
                    className="w-full rounded-lg text-sm font-semibold uppercase tracking-wider py-3 transition-all duration-300"
                    style={{
                      background: isPending
                        ? "oklch(0.55 0.18 200)"
                        : "linear-gradient(135deg, oklch(0.65 0.20 200), oklch(0.55 0.22 230))",
                      color: "white",
                      boxShadow: isPending
                        ? "none"
                        : "0 0 20px oklch(0.75 0.18 200 / 0.3)",
                    }}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin inline" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
