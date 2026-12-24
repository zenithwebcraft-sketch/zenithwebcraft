import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { Cpu, Network, ShieldCheck, Layers } from "lucide-react";

const Philosophy = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Network,
      title: t('philosophy.values.architecture.title'),
      desc: t('philosophy.values.architecture.desc'),
    },
    {
      icon: Cpu,
      title: t('philosophy.values.appliedAi.title'),
      desc: t('philosophy.values.appliedAi.desc'),
    },
    {
      icon: ShieldCheck,
      title: t('philosophy.values.reliability.title'),
      desc: t('philosophy.values.reliability.desc'),
    },
    {
      icon: Layers,
      title: t('philosophy.values.delivery.title'),
      desc: t('philosophy.values.delivery.desc'),
    },
  ];

  const stats = [
    { value: "20+", label: t('philosophy.stats.years') },
    { value: "100%", label: t('philosophy.stats.pipelines') },
    { value: "24/7", label: t('philosophy.stats.agents') },
    { value: "24h", label: t('philosophy.stats.response') },
  ];

  return (
    <section id="philosophy" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-heading font-bold mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {t('philosophy.title')}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Main text & stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-lg md:text-xl text-foreground/90 font-body leading-relaxed mb-8">
                {t('philosophy.text')}
              </p>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-card p-6 rounded-lg border border-border">
                    <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Values grid */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="bg-card p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                    <Icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-heading font-bold mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.desc}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
