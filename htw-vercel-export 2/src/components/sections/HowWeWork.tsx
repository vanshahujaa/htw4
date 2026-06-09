import { motion } from "framer-motion";

export function HowWeWork() {
  const steps = [
    {
      number: "01",
      title: "Understand Goals",
      description: "We start with a deep conversation to understand your life aspirations, family structure, and financial dreams."
    },
    {
      number: "02",
      title: "Analyze Position",
      description: "A thorough review of your current assets, liabilities, income, cash flow, and risk tolerance profile."
    },
    {
      number: "03",
      title: "Build Strategy",
      description: "Creating a personalized, actionable roadmap with specific recommendations for investments and insurance."
    },
    {
      number: "04",
      title: "Ongoing Guidance",
      description: "Regular portfolio reviews, rebalancing, and adjustments as your life circumstances evolve."
    }
  ];

  return (
    <section id="how-we-work" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Our Structured Approach
            </h2>
            <p className="text-lg text-muted-foreground">
              A disciplined, transparent process to take you from where you are to where you want to be.
            </p>
          </motion.div>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-10 right-10 h-0.5 bg-border z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="w-24 h-24 rounded-full bg-background border-[4px] border-card shadow-lg flex items-center justify-center text-2xl font-serif font-bold text-primary mb-6 relative z-10">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
