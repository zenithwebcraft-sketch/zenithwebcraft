import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { Bot, ScanText, Workflow, ArrowUpRight, Sparkles } from "lucide-react";

const ArchitectureFlow = ({ nodes }: { nodes: [string, string, string] }) => {
  return (
    <div className="mb-6 rounded-lg bg-background/60 border border-white/10 p-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          PIPELINE ARCHITECTURE
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-1.5">
        {nodes.map((node, idx) => (
          <div key={idx} className="contents">
            <div className="w-full sm:w-auto sm:flex-1 text-center px-2 py-1.5 rounded bg-card/90 border border-white/10 font-mono text-[10px] xl:text-[11px] text-foreground/90 leading-tight truncate">
              {node}
            </div>
            {idx < nodes.length - 1 && (
              <>
                {/* Horizontal connector on sm+ */}
                <svg
                  className="hidden sm:block w-4 h-3 text-primary/70 flex-shrink-0"
                  viewBox="0 0 16 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 6H14M14 6L10 2M14 6L10 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {/* Vertical connector on mobile */}
                <svg
                  className="sm:hidden w-3 h-3.5 text-primary/70 flex-shrink-0"
                  viewBox="0 0 12 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 1V12M6 12L2 8M6 12L10 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const SelectedWork = () => {
  const { t } = useTranslation();

  const caseStudies = [
    {
      title: t('work.tibumetrico.title'),
      category: t('work.tibumetrico.category'),
      description: t('work.tibumetrico.description'),
      icon: Bot,
      nodes: ["RSS / Boxscores", "Gemini + Python", "9:16 Video & Web"] as [string, string, string],
      stack: ["Python", "Gemini", "GitHub API", "Vercel"],
    },
    {
      title: t('work.fivethirty.title'),
      category: t('work.fivethirty.category'),
      description: t('work.fivethirty.description'),
      icon: ScanText,
      nodes: ["Route Screenshot", "Gemini OCR", "Supabase + Maps"] as [string, string, string],
      stack: ["Vue.js", "Supabase", "Google Maps API", "Gemini OCR"],
    },
    {
      title: t('work.outreach.title'),
      category: t('work.outreach.category'),
      description: t('work.outreach.description'),
      icon: Workflow,
      nodes: ["Google Maps API", "n8n Workflow", "Demo Site + Mail"] as [string, string, string],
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
                className="group cursor-pointer relative overflow-hidden rounded-xl bg-card/60 backdrop-blur-md border border-white/10 hover:border-primary/40 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.18)] transition-all duration-300 hover:-translate-y-1 p-7 flex flex-col justify-between shadow-lg"
              >
                {/* Subtle ambient glow on hover */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/15 transition-colors duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                      {study.category}
                    </span>
                  </div>

                  {/* 3-Step Architecture Diagram */}
                  <ArchitectureFlow nodes={study.nodes} />

                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {study.title}
                  </h3>

                  <p className="text-sm text-foreground/75 font-body leading-relaxed mb-6">
                    {study.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="font-mono text-[10px] font-medium px-2.5 py-0.5 rounded bg-secondary/80 text-muted-foreground border border-white/10"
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

        {/* Coming Soon Teaser */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-card/50 backdrop-blur-md border border-white/10 font-mono text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary flex-shrink-0" />
            <span>Coming Soon: Automated E-Commerce POD Engine (shop.zenithwebcraft.com)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SelectedWork;
