import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sunil Ghai",
      designation: "Retired GM, National Fertilizers Ltd",
      platform: "Google Review",
      rating: 5,
      text: "Really a competent, intelligent and dedicated financial consultant. Full knowledge of market and customer based investments.",
      image: "/test1.jpg"
    },
    {
      name: "Enathickal Koshi",
      designation: "Koshi and George, CA Firm",
      platform: "Google Review",
      rating: 5,
      text: "I am a Chartered Accountant in practice. But CAs too sometimes need guidance... Shaily comes across as a person of high integrity and one who strives to provide the best professional service to clients.",
      image: "/test3.jpg"
    },
    {
      name: "Kartik Goyal",
      designation: "Senior Business Development Manager, Simplotel",
      platform: "LinkedIn",
      rating: null,
      text: "I highly recommend working with Shaily as a financial consultant. I've been her client for about a year, and her empathy and financial knowledge have been a huge help...",
      image: "/test3b.jpg"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Client Stories
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear directly from the families and professionals we guide.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
              
              {test.rating && (
                <div className="flex gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              )}
              
              <p className="text-foreground italic mb-6 relative z-10 leading-relaxed min-h-[100px]">
                "{test.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 cursor-pointer hover:border-primary transition-colors">
                      <img src={test.image} alt={test.name} className="w-full h-full object-cover" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl bg-transparent border-none shadow-none p-0">
                    <img src={test.image} alt={test.name} className="w-full h-auto rounded-lg shadow-2xl" />
                  </DialogContent>
                </Dialog>
                
                <div>
                  <h4 className="font-semibold text-foreground">{test.name}</h4>
                  <p className="text-xs text-primary font-medium leading-snug">{test.designation}</p>
                  <span className="text-xs text-muted-foreground">{test.platform}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonial */}
        <motion.div
          className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative bg-card border border-border"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h3 className="text-2xl font-serif font-bold text-foreground">A Client's Perspective</h3>
              <p className="text-muted-foreground">Watch how our personalized financial planning approach has made a tangible difference in our clients' lives.</p>
              <div className="pt-2">
                <p className="font-semibold text-foreground">Dr. Indu Prakash Singh</p>
                <p className="text-xs text-primary font-medium">Sociologist, TEDx Speaker, Author, Consultant</p>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 aspect-video relative rounded-xl overflow-hidden bg-black/5 flex-shrink-0 group cursor-pointer border border-border/50">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all z-10">
                    <div className="w-16 h-16 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-xl">
                      <Play className="w-6 h-6 ml-1 fill-current" />
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-black border-none p-0 overflow-hidden rounded-xl">
                  <video controls autoPlay className="w-full h-auto aspect-video">
                    <source src="/test4.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </DialogContent>
              </Dialog>
              {/* Fallback poster or gradient if video doesn't load a frame */}
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
