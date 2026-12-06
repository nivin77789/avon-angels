import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  role: "bot" | "user";
  text: string;
}

const quickReplies = [
  "What is Avon Angels Home Care?",
  "Are you CQC registered?",
  "What services are proposed?",
  "Which age groups will you support?",
];

const botResponses: Record<string, string> = {
  "what is avon angels home care?":
    "Avon Angels Home Care is an organisation preparing to provide domiciliary care services to adults in their own homes, with a particular focus on dementia care and mental health support.",
  "are you cqc registered?":
    "Avon Angels Home Care is currently applying for registration with the Care Quality Commission (CQC). We are not yet a CQC-registered provider. Regulated personal care services will only commence once necessary registration has been granted.",
  "what services are proposed?":
    "Our proposed areas of support include Dementia Care, Mental Health Support, Personal Care, Companionship Support, and Daily Living Support for adults aged 18 and above.",
  "which age groups will you support?":
    "Our proposed service is intended for adults aged 18–65 and adults aged 65 and above.",
};

const getReply = (msg: string): string => {
  const lower = msg.toLowerCase().trim();
  for (const [key, val] of Object.entries(botResponses)) {
    if (lower.includes(key.replace("?", "").slice(0, 15))) return val;
  }
  if (lower.includes("cqc") || lower.includes("register") || lower.includes("commence") || lower.includes("when"))
    return botResponses["are you cqc registered?"];
  if (lower.includes("service") || lower.includes("dementia") || lower.includes("mental") || lower.includes("personal") || lower.includes("companion") || lower.includes("daily"))
    return botResponses["what services are proposed?"];
  if (lower.includes("age") || lower.includes("18") || lower.includes("65") || lower.includes("who"))
    return botResponses["which age groups will you support?"];
  if (lower.includes("enquir") || lower.includes("contact") || lower.includes("area"))
    return "You can contact our team at +44 7500 111987, email hello@avonangels.co.uk, or use the Contact Us page to discuss our proposed services and make an enquiry.";
  if (lower.includes("whatsapp"))
    return "You can message us directly on WhatsApp at +44 7500 111987 or click the WhatsApp widget at the bottom left.";
  if (lower.includes("hello") || lower.includes("hi"))
    return "Hello! 👋 Welcome to Avon Angels Home Care. How can I help you today?";
  if (lower.includes("thank"))
    return "You're welcome! Please let us know if you have any further questions.";
  return "Thank you for your message! You can call us on +44 7500 111987, email hello@avonangels.co.uk, or complete our Contact Us form to discuss our proposed services.";
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hello! 👋 Welcome to Avon Angels Home Care. How can we help with your enquiry today?" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: getReply(text) }]);
    }, 500);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-3 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Open chat assistant"
      >
        {open ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-3 sm:bottom-24 sm:right-6 z-50 w-[360px] max-w-[calc(100vw-1.5rem)] bg-card rounded-2xl border border-border/50 shadow-2xl overflow-hidden flex flex-col"
            style={{ height: "480px" }}
          >
            <div className="bg-primary text-primary-foreground p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-semibold text-sm">Avon Angels Home Care</div>
                <div className="text-xs opacity-80 font-body">Enquiry Assistant</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}
                >
                  {m.role === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-3.5 h-3.5 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm font-body ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-3.5 h-3.5 text-accent" />
                    </div>
                  )}
                </motion.div>
              ))}
              <div ref={endRef} />

              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {quickReplies.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="text-xs font-body px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-border/50 flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="rounded-full text-sm font-body flex-1"
              />
              <Button type="submit" size="icon" className="rounded-full w-9 h-9 flex-shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
