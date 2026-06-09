import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[hsl(214,55%,18%)] relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            className="flex-1 text-center lg:text-left space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-primary">
                Ready to Secure Your Future?
              </h2>
              <p className="text-lg text-white/80 leading-relaxed">
                Take the first step towards financial clarity. Schedule a complimentary discovery conversation today to discuss your goals and how we can help achieve them.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-black/10">
                <a href="https://wa.me/919315411082" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full max-w-md bg-background/5 backdrop-blur-md border border-white/10 rounded-3xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif font-bold mb-8 border-b border-white/10 pb-4 text-primary">Contact Information</h3>
            
            <div className="space-y-6">
              <a href="mailto:ahuja.shaily@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/60 mb-1">Email</div>
                  <div className="font-medium text-white/90 group-hover:text-primary transition-colors">ahuja.shaily@gmail.com</div>
                </div>
              </a>
              
              <a href="tel:+919315411082" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors text-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/60 mb-1">Phone / WhatsApp</div>
                  <div className="font-medium text-white/90 group-hover:text-primary transition-colors">+91 9315411082</div>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/shaily-ahuja-7b428b216" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors text-primary">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/60 mb-1">LinkedIn</div>
                  <div className="font-medium text-white/90 group-hover:text-primary transition-colors">Connect with Shaily Ahuja</div>
                </div>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
