import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { Bot, ScanText, Workflow, ArrowUpRight } from "lucide-react";

const SelectedWork = () => {
  const { t } = useTranslation();

  const caseStudies = [
    {
      title: t('work.tibumetrico.title'),
      category: t('work.tibumetrico.category'),
      description: t('work.tibumetrico.description'),
      icon: Bot,
      stack: ["Python", "Gemini", "GitHub API", "Vercel"],
    },
    {
      title: t('work.fivethirty.title'),
      category: t('work.fivethirty.category'),
      description: t('work.fivethirty.description'),
      icon: ScanText,
      stack: ["Vue.js", "Supabase", "Google Maps API", "Gemini OCR"],
    },
    {
      title: t('work.outreach.title'),
      category: t('work.outreach.category'),
      description: t('work.outreach.description'),
      icon: Workflow,
      stack: ["n8n", "Lead Enrichment", "Demo Gen", "Direct Mail"],
    },
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="selected-work" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold">
            {t('work.title')}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl font-body text-base md:text-lg">
            {t('work.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => {
            const Icon = study.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={scrollToContact}
                className="group cursor-pointer relative overflow-hidden rounded-xl bg-card/50 backdrop-blur-md border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 p-7 flex flex-col justify-between shadow-lg"
              >
                {/* Subtle ambient glow on hover */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/15 transition-colors duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-medium uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                      {study.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {study.title}
                  </h3>

                  <p className="text-sm text-foreground/75 font-body leading-relaxed mb-6">
                    {study.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-secondary/80 text-muted-foreground border border-border/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
