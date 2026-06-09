import { motion } from "framer-motion";
import { Building2, Briefcase, Landmark, PiggyBank, HeartHandshake } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      company: "IDBI Ltd",
      icon: Building2,
      delay: 0
    },
    {
      company: "Kotak Mahindra Bank",
      icon: Landmark,
      delay: 0.1
    },
    {
      company: "Royal Bank of Scotland",
      icon: Briefcase,
      delay: 0.2
    },
    {
      company: "Karvy Private Wealth",
      icon: PiggyBank,
      delay: 0.3
    },
    {
      company: "Health to Wealth",
      title: "Founder",
      icon: HeartHandshake,
      delay: 0.4,
      current: true
    }
  ];

  return (
    <section className="py-20 bg-background border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">Institutional Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">A foundation built on years of experience with leading financial institutions.</p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-stretch gap-6 md:gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 w-full sm:w-[200px] ${
                exp.current 
                  ? "bg-primary/5 border-primary/30 shadow-[0_0_20px_rgba(201,168,76,0.1)]" 
                  : "bg-card border-border/50 hover:border-primary/30 grayscale hover:grayscale-0 opacity-70 hover:opacity-100"
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: exp.delay }}
            >
              <exp.icon className={`w-10 h-10 mb-4 ${exp.current ? "text-primary" : "text-muted-foreground"}`} strokeWidth={1.5} />
              <h3 className={`text-center font-medium ${exp.current ? "text-foreground font-serif text-lg" : "text-muted-foreground text-sm"}`}>
                {exp.company}
              </h3>
              {exp.title && (
                <span className="text-primary text-xs font-semibold mt-1 tracking-wider uppercase">{exp.title}</span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Certifications & Registrations</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "AMFI Registered MFD · ARN-179602",
              "IRDAI IC-38 Certified",
            ].map((cert) => (
              <span
                key={cert}
                className="px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium bg-primary/5 tracking-wide"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
