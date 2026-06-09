import { motion } from "framer-motion";
import { 
  LineChart, 
  Wallet, 
  Target, 
  PieChart, 
  ShieldCheck, 
  BarChart3, 
  BookOpen, 
  Users 
} from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Comprehensive Financial Planning",
      description: "Holistic strategies covering all aspects of your financial life to ensure long-term stability and growth.",
      icon: LineChart
    },
    {
      title: "Investment Advisory & Portfolio Mgmt",
      description: "Tailored investment portfolios designed to maximize returns while managing risk according to your profile.",
      icon: Wallet
    },
    {
      title: "Goal-Based Planning",
      description: "Structured plans for specific milestones like children's education, home purchase, or a comfortable retirement.",
      icon: Target
    },
    {
      title: "Mutual Fund Recommendations",
      description: "Expert selection and ongoing monitoring of mutual fund schemes aligned with your investment horizon.",
      icon: PieChart
    },
    {
      title: "Insurance Planning",
      description: "Comprehensive risk coverage analysis including life, health, and critical illness to protect your family's future.",
      icon: ShieldCheck
    },
    {
      title: "Risk Profiling & Asset Allocation",
      description: "Scientific assessment of your risk tolerance matched with the optimal mix of equity, debt, and alternative assets.",
      icon: BarChart3
    },
    {
      title: "Financial Wellness Workshops",
      description: "Educational sessions designed to empower individuals with essential financial literacy and investment knowledge.",
      icon: BookOpen
    },
    {
      title: "Group Insurance Planning",
      description: "Customized corporate insurance solutions to protect employees while optimizing company resources.",
      icon: Users
    }
  ];

  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Our Expertise & Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive wealth management solutions tailored to your unique financial landscape.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-background p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3 leading-snug">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
