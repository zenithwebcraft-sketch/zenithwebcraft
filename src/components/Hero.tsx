import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Radar } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { trackCTAClick } from '@/analytics';
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const { t } = useTranslation();

  const scrollToContact = () => {
    trackCTAClick('Hero', t('hero.cta'));
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRadar = () => {
    trackCTAClick('Hero', t('hero.secondaryCta'));
    const radarSection = document.getElementById('ai-radar');
    radarSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="Abstract elegant background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/55 to-background/85 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center py-12 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Live System Status Badge */}
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-card/60 backdrop-blur-md border border-white/10 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-foreground/90 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>SYSTEM STATUS: PIPELINES ACTIVE</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading font-extrabold tracking-wider mb-8 sm:mb-10 text-foreground leading-tight sm:leading-none">
            {t('hero.title.line1')}<br />{t('hero.title.line2')}<br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>{t('hero.title.line3')}
          </h1>

          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-foreground/80 font-body mb-10 sm:mb-12 max-w-3xl mx-auto px-2 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 text-lg sm:text-xl px-10 sm:px-12 py-7 sm:py-8 uppercase tracking-wide font-medium shadow-lg hover:shadow-xl"
            >
              {t('hero.cta')}
            </Button>

            <Button
              onClick={scrollToRadar}
              variant="outline"
              size="lg"
              className="border-white/10 bg-background/40 backdrop-blur-sm text-foreground hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-all duration-300 text-base sm:text-lg px-8 py-7 sm:py-8 uppercase tracking-wide font-medium gap-2.5"
            >
              <Radar className="h-5 w-5 text-primary" />
              {t('hero.secondaryCta')}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
