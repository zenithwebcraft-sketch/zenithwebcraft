import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { trackCTAClick } from '@/analytics';

const Services = () => {
  const { t } = useTranslation();

  const pricingPlans = [
    {
      code: "01 // AUDIT",
      name: t('services.audit.name'),
      price: t('services.audit.price'),
      description: t('services.audit.description'),
      features: [
        t('services.audit.feature1'),
        t('services.audit.feature2'),
        t('services.audit.feature3'),
        t('services.audit.feature4'),
      ],
      cta: t('services.audit.cta'),
    },
    {
      code: "02 // AGENTS",
      name: t('services.agents.name'),
      price: t('services.agents.price'),
      description: t('services.agents.description'),
      features: [
        t('services.agents.feature1'),
        t('services.agents.feature2'),
        t('services.agents.feature3'),
        t('services.agents.feature4'),
        t('services.agents.feature5'),
      ],
      cta: t('services.agents.cta'),
      featured: true,
    },
    {
      code: "03 // PLATFORM",
      name: t('services.platform.name'),
      price: t('services.platform.price'),
      description: t('services.platform.description'),
      features: [
        t('services.platform.feature1'),
        t('services.platform.feature2'),
        t('services.platform.feature3'),
        t('services.platform.feature4'),
        t('services.platform.feature5'),
      ],
      cta: t('services.platform.cta'),
    },
  ];

  const scrollToContact = (ctaLabel: string) => {
    trackCTAClick('Services', ctaLabel);
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl md:text-6xl font-heading font-bold text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('services.title')}
        </motion.h2>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 items-stretch"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`bg-card/60 backdrop-blur-md border-white/10 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.18)] hover:-translate-y-1 flex flex-col overflow-hidden ${
                plan.featured ? 'ring-1 ring-primary/60 shadow-[0_0_35px_-12px_hsl(var(--primary)/0.2)]' : ''
              }`}
            >
              {plan.featured && (
                <div className="bg-primary text-primary-foreground text-center py-2 text-xs font-mono font-semibold uppercase tracking-widest">
                  {t('services.recommended')}
                </div>
              )}
              <CardHeader>
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary/80 mb-1 block">
                  {plan.code}
                </span>
                <CardTitle className="text-2xl font-heading tracking-wide">{plan.name}</CardTitle>
                <CardDescription className="text-muted-foreground min-h-[48px] pt-1">
                  {plan.description}
                </CardDescription>
                <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <span className="text-2xl lg:text-3xl font-heading font-bold text-primary tracking-wide">
                    {plan.price}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-card-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-4">
                <Button 
                  onClick={() => scrollToContact(plan.cta)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 uppercase tracking-wide font-medium"
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-foreground/80 font-body flex items-center justify-center gap-2 flex-wrap text-sm md:text-base">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>{t('services.specialOffer')}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
