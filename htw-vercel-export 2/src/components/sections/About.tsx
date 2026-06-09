import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[3/4] lg:aspect-square w-full max-w-md mx-auto lg:max-w-none relative rounded-2xl overflow-hidden shadow-xl border border-border">
              <img 
                src="/award.jpg" 
                alt="Shaily Ahuja receiving an award" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating stat card */}
            <div className="absolute -right-4 md:-right-8 -bottom-8 bg-background border border-border p-6 rounded-2xl shadow-2xl max-w-[200px]">
              <div className="text-3xl font-serif text-primary mb-1">14+</div>
              <div className="text-sm font-medium text-foreground">Years of Excellence in Banking & Wealth</div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-medium tracking-widest uppercase text-sm">About The Founder</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Guiding Your Financial Journey
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                Shaily Ahuja is a dedicated financial advisory expert specializing in financial planning and insurance. After 14 years in the banking industry with institutions like IDBI Ltd, Kotak Mahindra Bank, Royal Bank of Scotland, and Karvy Private Wealth, she founded Health to Wealth Financial Consultancy.
              </p>
              <p>
                Her mission is simple yet profound: to help families achieve long-term financial confidence and peace of mind. Navigating the complexities of wealth management requires not just expertise, but genuine care and understanding of each family's unique aspirations.
              </p>
              <p>
                Today, she serves over 100 families and manages assets exceeding INR 3 crore through a highly transparent, personalized, and goal-oriented approach to financial guidance.
              </p>
            </div>
            
            <div className="pt-6">
              <img 
                src="/mam.jpg" 
                alt="Signature" 
                className="w-32 h-auto opacity-50 mix-blend-luminosity rounded-full block md:hidden mb-4" 
                style={{ objectFit: 'cover', height: '64px', width: '64px' }}
              />
              <div className="font-serif text-xl text-foreground">Shaily Ahuja</div>
              <div className="text-sm text-primary">Founder, Health to Wealth</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
