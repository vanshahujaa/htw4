import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp, Award } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold tracking-wide shadow-md shadow-primary/30">
              Premium Financial Advisory
            </div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-[1.1] mb-6"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.07,
                    delayChildren: 0.55,
                  },
                },
              }}
              initial="hidden"
              animate="visible"
            >
              {[
                { text: "Helping", gold: false },
                { text: "Families", gold: false },
                { text: "Build", gold: false },
                { text: "Wealth", gold: false },
                { text: "With", gold: false },
                { text: "Confidence", gold: true },
                { text: "&", gold: false },
                { text: "Clarity", gold: false },
              ].map((item, i, arr) => (
                <motion.span
                  key={i}
                  className={`inline-block${item.gold ? " text-primary italic" : ""}${i < arr.length - 1 ? " mr-[0.26em]" : ""}`}
                  variants={{
                    hidden: { opacity: 0, y: 10, filter: "blur(8px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
                    },
                  }}
                >
                  {item.text}
                </motion.span>
              ))}
            </motion.h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Personalized financial planning, mutual fund advisory, insurance solutions, and long-term wealth guidance backed by 14+ years of banking and wealth management experience.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Button asChild size="lg" className="w-full sm:w-auto text-base h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                <a href="https://forms.gle/LgvVWsTZXFTzwuCf6" target="_blank" rel="noopener noreferrer">Schedule a Consultation</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 rounded-full border-border hover:bg-accent text-foreground">
                <a href="https://wa.me/919315411082" target="_blank" rel="noopener noreferrer">
                  Connect on WhatsApp
                </a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <Users className="w-5 h-5" />
                  <span className="font-bold text-xl">100+</span>
                </div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Families Served</span>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-bold text-xl">INR 3+ Cr</span>
                </div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Assets Managed</span>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <Award className="w-5 h-5" />
                  <span className="font-bold text-xl">14+</span>
                </div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Years Exp.</span>
              </div>
            </div>
          </motion.div>

          {/* Portrait Image */}
          <motion.div 
            className="flex-1 relative max-w-md w-full lg:max-w-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <img 
                src="/mam.jpg" 
                alt="Shaily Ahuja - Financial Advisor" 
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Floating decoration */}
            <motion.div 
              className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary rounded-full -z-10 blur-2xl opacity-40"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
