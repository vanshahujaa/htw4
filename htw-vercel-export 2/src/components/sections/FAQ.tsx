import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "Why should I work with a financial advisor?",
      answer: "Managing finances alone can be overwhelming. A financial advisor brings expertise, objectivity, and a structured approach to help you make informed decisions, avoid costly mistakes, and stay on track toward your long-term goals."
    },
    {
      question: "How do you help with mutual fund investments?",
      answer: "I analyze your financial goals, risk appetite, and investment horizon to recommend suitable mutual fund schemes. I also monitor your portfolio regularly and suggest rebalancing as needed."
    },
    {
      question: "Is financial planning only for high-income individuals?",
      answer: "Absolutely not. Financial planning is for everyone — regardless of income level. Whether you're just starting out or building wealth over decades, having a plan helps you maximize what you have and build toward a secure future."
    },
    {
      question: "How often should investments be reviewed?",
      answer: "I recommend reviewing your portfolio at least once every six months, or whenever there is a significant life event — marriage, childbirth, job change, or retirement planning milestones."
    },
    {
      question: "Do you help with retirement planning?",
      answer: "Yes. Retirement planning is one of our core services. We help you estimate future needs, identify the right instruments, and build a corpus that ensures financial independence in your retirement years."
    },
    {
      question: "How do I get started?",
      answer: "Simply reach out via phone, email, or WhatsApp. We start with a complimentary discovery conversation to understand your goals before recommending any solutions."
    },
    {
      question: "What makes Health to Wealth different?",
      answer: "We combine 14+ years of institutional banking knowledge with a deeply personal, client-first approach. You're not just a portfolio number here — we invest in understanding your life goals and building trust over the long term."
    },
    {
      question: "Do you provide insurance planning too?",
      answer: "Yes. Insurance is a critical pillar of financial security. I help you evaluate life insurance, health insurance, and other risk covers to ensure you and your family are protected."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Clear answers to common questions about our services and approach.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-background border border-border px-6 py-2 rounded-xl data-[state=open]:border-primary/30 data-[state=open]:shadow-sm transition-all"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
