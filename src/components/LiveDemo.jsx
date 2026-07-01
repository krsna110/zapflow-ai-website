import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

const conversation = [
  { from: "user", text: "Hey, I want to order 2 butter chicken and 1 dal makhani" },
  { from: "agent", text: "Got it! 🍛 2x Butter Chicken + 1x Dal Makhani. That's ₹870 total. Delivery to your saved address?" },
  { from: "user", text: "Yes, same address" },
  { from: "agent", text: "Order confirmed! 🎉 Order #4821 placed. ETA: 35 mins. You'll get a tracking link shortly. Anything else?" },
  { from: "user", text: "Can you add a mango lassi?" },
  { from: "agent", text: "Added 1x Mango Lassi (₹120). Updated total: ₹990. I'll notify you when it's out for delivery! 🚀" },
];

export default function LiveDemo() {
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    let msgIndex = 0;
    let timeoutId;

    const showNext = () => {
      if (msgIndex >= conversation.length) {
        // Reset and loop
        timeoutId = setTimeout(() => {
          setVisibleMessages([]);
          msgIndex = 0;
          timeoutId = setTimeout(showNext, 1000);
        }, 4000);
        return;
      }

      const msg = conversation[msgIndex];

      // Show typing indicator before agent messages
      if (msg.from === "agent") {
        setIsTyping(true);
        timeoutId = setTimeout(() => {
          setIsTyping(false);
          setVisibleMessages((prev) => [...prev, msg]);
          msgIndex++;
          timeoutId = setTimeout(showNext, 1500);
        }, 1200);
      } else {
        setVisibleMessages((prev) => [...prev, msg]);
        msgIndex++;
        timeoutId = setTimeout(showNext, 1000);
      }
    };

    timeoutId = setTimeout(showNext, 1000);
    return () => clearTimeout(timeoutId);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [visibleMessages, isTyping]);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label mb-4 block">Live Demo</span>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl mb-6">
              Watch it <span className="gradient-text">handle orders</span> in
              real-time
            </h2>
            <p className="text-white/40 mb-6 leading-relaxed">
              This is a live simulation of our WhatsApp AI agent processing a
              food order — qualifying, confirming, and upselling automatically.
            </p>
            <div className="space-y-3">
              {[
                "Understands natural language orders",
                "Auto-calculates totals & confirms delivery",
                "Handles modifications mid-conversation",
                "Sends tracking & follow-up messages",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-sm text-white/50"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-matrix flex-shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Phone mockup */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-[320px] sm:w-[360px]">
              {/* Phone frame */}
              <div className="glass rounded-[2rem] p-1 glow-green">
                <div className="bg-dark-card rounded-[1.8rem] overflow-hidden">
                  {/* Phone header */}
                  <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-matrix to-teal flex items-center justify-center text-xs font-bold text-dark">
                      ZF
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Zapflow AI Agent
                      </p>
                      <p className="text-[10px] text-green-300">
                        online • typically replies instantly
                      </p>
                    </div>
                  </div>

                  {/* Chat area */}
                  <div
                    ref={chatRef}
                    className="h-[400px] overflow-y-auto p-4 space-y-3 bg-[#0b1510] scrollbar-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  >
                    {/* System message */}
                    <div className="flex justify-center">
                      <span className="text-[10px] text-white/20 bg-white/5 px-3 py-1 rounded-full">
                        Messages are end-to-end encrypted
                      </span>
                    </div>

                    {visibleMessages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${
                          msg.from === "user" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                            msg.from === "user"
                              ? "bg-[#005c4b] text-white rounded-tr-sm"
                              : "bg-white/8 text-white/90 rounded-tl-sm border border-white/5"
                          }`}
                        >
                          {msg.text}
                          <span className="block text-[9px] text-white/30 mt-1 text-right">
                            {new Date().toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing indicator */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="bg-white/8 border border-white/5 px-4 py-3 rounded-xl rounded-tl-sm flex items-center gap-1.5">
                          <div className="typing-dot" />
                          <div className="typing-dot" />
                          <div className="typing-dot" />
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Input bar */}
                  <div className="bg-[#0b1510] border-t border-white/5 px-3 py-2 flex items-center gap-2">
                    <div className="flex-1 bg-white/5 rounded-full px-4 py-2 text-xs text-white/30">
                      Type a message...
                    </div>
                    <div className="w-8 h-8 rounded-full bg-matrix/20 flex items-center justify-center">
                      <span className="text-matrix text-sm">▶</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative glow */}
              <div className="absolute -inset-4 bg-matrix/5 rounded-[3rem] blur-2xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
