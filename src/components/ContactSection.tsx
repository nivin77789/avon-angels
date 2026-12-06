import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Send, ShieldAlert, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { db, ref as dbRef, push } from "@/lib/firebase";

const contactInfo: { icon: any; label: string; value: string; href?: string }[] = [
  { icon: Phone, label: "Telephone", value: "+44 7500 111987", href: "tel:+447500111987" },
  { icon: MessageSquare, label: "WhatsApp", value: "+44 7500 111987", href: "https://wa.me/447500111987" },
  { icon: Mail, label: "Email", value: "hello@avonangels.co.uk", href: "mailto:hello@avonangels.co.uk" },
  { icon: MapPin, label: "Address", value: "Stratford-upon-Avon, Warwickshire, UK" },
];

const enquiryTypes = [
  "Dementia Care",
  "Mental Health Support",
  "Personal Care",
  "Companionship Support",
  "Daily Living Support",
  "General Enquiry",
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    try {
      await push(dbRef(db, "assessments"), {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        careType: formData.get("enquiryType"),
        message: formData.get("message"),
        timestamp: Date.now(),
        read: false,
      });
      toast({ title: "Enquiry submitted!", description: "Thank you for contacting Avon Angels Home Care. Our team will be in touch soon." });
      form.reset();
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    }
    setSending(false);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 section-green-light relative overflow-hidden">
      <div
        className="absolute top-10 right-10 w-80 h-80 rounded-full pointer-events-none opacity-50"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.12), transparent 70%)" }}
      />

      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-body font-semibold mb-5">
            Contact Us
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-foreground mb-5">
            We Are Here to <span className="text-gradient">Hear From You</span>
          </h2>
          <p className="font-body text-muted-foreground text-base sm:text-lg leading-relaxed mb-3">
            Whether you are looking for information about our proposed services or would like to make an enquiry on behalf of a loved one, we would be pleased to hear from you.
          </p>
          <p className="font-body text-muted-foreground text-sm sm:text-base leading-relaxed">
            At Avon Angels Home Care, we understand that choosing the right support is an important decision. We aim to make the process as straightforward and welcoming as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
          {/* Contact Details Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border/60 shadow-sm space-y-5">
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                Contact Details
              </h3>
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <c.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-foreground text-sm">{c.label}</div>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-body text-muted-foreground text-sm hover:text-primary transition-colors block"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <div className="font-body text-muted-foreground text-sm">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card rounded-2xl p-6 border border-amber-500/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-body text-muted-foreground leading-relaxed">
                Avon Angels Home Care is currently applying for registration with the Care Quality Commission (CQC). The organisation is not currently CQC registered. Regulated activities will only commence once the necessary registration has been granted.
              </p>
            </div>
          </motion.div>

          {/* Enquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-card rounded-2xl p-6 sm:p-8 space-y-4 sm:space-y-5 border border-border/60 shadow-lg relative overflow-hidden"
          >
            <div>
              <label className="text-xs sm:text-sm font-body font-medium text-foreground mb-1.5 block">
                Full Name <span className="text-destructive">*</span>
              </label>
              <Input
                name="name"
                required
                placeholder="Enter your full name"
                className="font-body text-base sm:text-sm h-11 sm:h-10 rounded-xl"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="text-xs sm:text-sm font-body font-medium text-foreground mb-1.5 block">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <Input
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.co.uk"
                  className="font-body text-base sm:text-sm h-11 sm:h-10 rounded-xl"
                />
              </div>
              <div>
                <label className="text-xs sm:text-sm font-body font-medium text-foreground mb-1.5 block">
                  Telephone Number <span className="text-destructive">*</span>
                </label>
                <Input
                  name="phone"
                  type="tel"
                  required
                  placeholder="Your telephone number"
                  className="font-body text-base sm:text-sm h-11 sm:h-10 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="text-xs sm:text-sm font-body font-medium text-foreground mb-1.5 block">
                Enquiry Type
              </label>
              <select
                name="enquiryType"
                className="w-full border border-input bg-background rounded-xl px-3 h-11 sm:h-10 text-base sm:text-sm font-body text-foreground"
              >
                {enquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs sm:text-sm font-body font-medium text-foreground mb-1.5 block">
                Your Message <span className="text-destructive">*</span>
              </label>
              <Textarea
                name="message"
                required
                placeholder="Please share details of your enquiry..."
                rows={4}
                className="font-body text-base sm:text-sm resize-none rounded-xl"
              />
            </div>

            <Button
              type="submit"
              disabled={sending}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-body text-sm sm:text-base py-5 sm:py-6 rounded-full font-semibold shadow-lg"
            >
              <span className="flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                {sending ? "Submitting..." : "Submit Enquiry"}
              </span>
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
