import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShieldAlert, Sparkles, CheckCircle2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { db, ref as dbRef, push } from "@/lib/firebase";

const STORAGE_KEY = "avon_angels_lead_modal_seen";
const WHATSAPP_NUMBER = "447500111987";

const enquiryOptions = [
  "Dementia Care",
  "Mental Health Support",
  "Personal Care",
  "Companionship Support",
  "Daily Living Support",
  "General Enquiry",
];

export const LeadPopupModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    enquiryType: "Dementia Care",
    message: "",
  });

  useEffect(() => {
    try {
      const hasSeen = localStorage.getItem(STORAGE_KEY);
      if (!hasSeen) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore localStorage exceptions
    }
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setSubmitting(true);

    const messageLines = [
      "👋 *New Service Enquiry — Avon Angels Home Care*",
      "━━━━━━━━━━━━━━━━━━━━",
      `👤 *Full Name:* ${formData.name.trim()}`,
      `📞 *Telephone Number:* ${formData.phone.trim()}`,
      formData.email.trim() ? `✉️ *Email:* ${formData.email.trim()}` : "",
      `🩺 *Enquiry Type:* ${formData.enquiryType}`,
      formData.message.trim() ? `💬 *Message:* ${formData.message.trim()}` : "",
      "━━━━━━━━━━━━━━━━━━━━",
      "_Submitted via Avon Angels Website_",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines
    )}`;
    setRedirectUrl(whatsappUrl);

    try {
      await push(dbRef(db, "assessments"), {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || "Not provided",
        careType: formData.enquiryType,
        message: formData.message.trim() || "Proposed service enquiry",
        source: "lead_popup_modal",
        timestamp: Date.now(),
        read: false,
      });
    } catch (err) {
      console.warn("Could not record lead to database:", err);
    }

    try {
      localStorage.setItem(STORAGE_KEY, "submitted");
    } catch {
      // Ignore
    }

    setSubmitting(false);
    setSubmitted(true);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeModal}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="relative w-full max-w-lg bg-card text-card-foreground rounded-3xl border border-border/80 shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col"
            role="dialog"
            aria-modal="true"
          >
            <div className="h-2 w-full bg-gradient-to-r from-primary via-emerald-500 to-accent" />

            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors z-20"
              aria-label="Close form"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="p-8 text-center space-y-5">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>

                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    Enquiry Ready!
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
                    We’ve prepared your enquiry for WhatsApp. If WhatsApp didn’t open automatically, click below:
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-3 max-w-xs mx-auto">
                  <a
                    href={redirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold py-3 px-5 rounded-xl shadow-lg transition-all"
                  >
                    Open WhatsApp Chat
                  </a>

                  <Button
                    variant="ghost"
                    onClick={closeModal}
                    className="font-body text-xs text-muted-foreground hover:text-foreground"
                  >
                    Done / Close
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-8 overflow-y-auto">
                <div className="mb-5 pr-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Enquire About Proposed Services
                  </div>
                  <h3 className="text-lg sm:text-2xl font-display font-bold text-foreground tracking-tight leading-snug">
                    We Are Here to Hear From You
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-muted-foreground mt-1">
                    Make an enquiry about our proposed services for dementia care, mental health support, personal care, companionship or daily living support.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="h-11 sm:h-10 text-base sm:text-sm rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Telephone Number <span className="text-destructive">*</span>
                      </label>
                      <Input
                        required
                        type="tel"
                        placeholder="e.g. +44 7500 111987"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-11 sm:h-10 text-base sm:text-sm rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="your@email.co.uk"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-11 sm:h-10 text-base sm:text-sm rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Enquiry Type
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm rounded-xl border border-input bg-background text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {enquiryOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Your Message <span className="text-muted-foreground font-normal">(optional)</span>
                    </label>
                    <Textarea
                      rows={2}
                      placeholder="Please share details of your enquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="text-base sm:text-sm rounded-xl resize-none"
                    />
                  </div>

                  <div className="p-2.5 rounded-xl bg-muted/50 border border-border/60 flex items-start gap-2 text-[11px] font-body text-muted-foreground">
                    <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>
                      Currently applying for CQC registration (not yet CQC registered). Regulated personal care activities will only commence once registration is granted.
                    </span>
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {submitting ? "Preparing Enquiry..." : "Submit Enquiry via WhatsApp"}
                  </Button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LeadPopupModal;
