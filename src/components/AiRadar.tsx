import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Radar, ArrowRight, ExternalLink, Sparkles, TrendingUp, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import radarPosts from "@/data/radar-posts.json";

export interface RadarPost {
  id: string;
  slug: string;
  date: string;
  title: string;
  whatHappened: string;
  businessImpact: string;
  agentIdea: string;
  sourceUrl: string;
}

const AiRadar = () => {
  const { t } = useTranslation();

  const latestPosts = ([...radarPosts] as RadarPost[])
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section id="ai-radar" className="py-20 md:py-32 border-t border-white/10">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary font-medium">
                <Radar className="h-4 w-4" />
                <span>Applied Intelligence Feed</span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-card/60 backdrop-blur-md border border-white/10 text-muted-foreground">
                AUTO-SYNC: MON / WED / FRI · 12:00 UTC
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-heading font-bold">
              {t('radar.title')}
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl font-body text-base md:text-lg">
              {t('radar.subtitle')}
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="border-white/10 bg-card/40 backdrop-blur-sm hover:border-primary/40 hover:bg-primary/10 hover:text-primary uppercase tracking-wide text-xs font-mono font-medium self-start md:self-auto"
          >
            <Link to="/radar" className="inline-flex items-center gap-2">
              {t('radar.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {latestPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-xl bg-card/60 backdrop-blur-md border border-white/10 hover:border-primary/40 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.18)] hover:-translate-y-1 transition-all duration-300 p-7 flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <time
                      dateTime={post.date}
                      className="font-mono text-[11px] font-medium uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20"
                    >
                      {post.date}
                    </time>
                    <span className="font-mono text-[10px] text-muted-foreground/80">
                      {post.id}
                    </span>
                  </div>
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
                  >
                    {t('radar.readSource')}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6 leading-snug">
                  {post.title}
                </h3>

                <div className="space-y-4 text-sm font-body">
                  <div className="pb-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-1.5">
                      WHAT HAPPENED
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                      {post.whatHappened}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-secondary/40 border border-white/10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-primary font-semibold mb-1.5 flex items-center gap-1.5">
                      <TrendingUp className="h-3.5 w-3.5" />
                      BUSINESS IMPACT
                    </p>
                    <p className="text-foreground/85 leading-relaxed">
                      {post.businessImpact}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-primary font-semibold mb-1.5 flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5" />
                      AGENT IDEA
                    </p>
                    <p className="text-foreground/85 leading-relaxed">
                      {post.agentIdea}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Live Proof Badge */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-card/70 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-foreground/80 font-body">
            <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
            <span>{t('radar.liveProof')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiRadar;
