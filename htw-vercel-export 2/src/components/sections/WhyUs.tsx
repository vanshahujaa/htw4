import { motion } from "framer-motion";
import { Clock, Briefcase, UserCheck, Eye, Users2, Shield } from "lucide-react";

export function WhyUs() {
  const features = [
    {
      title: "14+ Years Experience",
      description: "Deep expertise gained from leading banks and wealth management institutions.",
      icon: Clock
    },
    {
      title: "4+ Years Consultancy",
      description: "Proven track record as an independent financial planner.",
      icon: Briefcase
    },
    {
      title: "Personalized Advice",
      description: "Strategies built around your specific life goals, not generic templates.",
      icon: UserCheck
    },
    {
      title: "Transparent Approach",
      description: "Clear communication about risks, returns, and fee structures.",
      icon: Eye
    },
    {
      title: "100+ Families Served",
      description: "Trusted by families across India to manage their wealth.",
      icon: Users2
    },
    {
      title: "Long-Term Focus",
      description: "We build enduring relationships that span generations.",
      icon: Shield
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Why Choose Health to Wealth?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We believe that financial consulting should be deeply personal. By combining institutional-grade expertise with boutique, client-first service, we offer a level of care and precision that large wealth management firms often miss.
            </p>
            <div className="space-y-4">
              <p className="text-muted-foreground flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Unbiased recommendations focused on your interests.
              </p>
              <p className="text-muted-foreground flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Continuous portfolio monitoring and proactive rebalancing.
              </p>
              <p className="text-muted-foreground flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Accessibility and responsiveness when you need us most.
              </p>
            </div>
          </motion.div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
