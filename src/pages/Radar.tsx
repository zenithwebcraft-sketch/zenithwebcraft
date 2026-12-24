import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Radar as RadarIcon, Sparkles, TrendingUp, Cpu } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import radarPosts from "@/data/radar-posts.json";
import type { RadarPost } from "@/components/AiRadar";

const Radar = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const sortedPosts = ([...radarPosts] as RadarPost[]).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-8">
            <Button
              asChild
              variant="ghost"
              className="text-muted-foreground hover:text-primary pl-0 gap-2 uppercase tracking-wide text-xs"
            >
              <Link to="/">
                <ArrowLeft className="h-4 w-4" />
                {t('radar.backHome')}
              </Link>
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-primary font-medium mb-3">
              <RadarIcon className="h-4 w-4" />
              <span>ZenithWebCraft Intelligence</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold">
              {t('radar.title')}
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl font-body text-base md:text-lg">
              {t('radar.subtitle')}
            </p>
          </motion.div>

          <div className="space-y-8">
            {sortedPosts.map((post, index) => (
              <motion.article
                key={post.id}
                id={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-xl bg-card/50 backdrop-blur-md border border-border hover:border-primary/50 transition-all duration-300 p-7 md:p-8 shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <time
                    dateTime={post.date}
                    className="text-xs font-medium uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20"
                  >
                    {post.date}
                  </time>
                  <a
                    href={post.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
                  >
                    {t('radar.readSource')}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6 leading-snug">
                  {post.title}
                </h2>

                <div className="space-y-5 text-sm md:text-base font-body">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                      {t('radar.whatHappened')}
                    </p>
                    <p className="text-foreground/85 leading-relaxed">
                      {post.whatHappened}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border/60">
                      <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 flex items-center gap-1.5">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {t('radar.businessImpact')}
                      </p>
                      <p className="text-foreground/85 leading-relaxed text-sm">
                        {post.businessImpact}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 flex items-center gap-1.5">
                        <Cpu className="h-3.5 w-3.5" />
                        {t('radar.agentIdea')}
                      </p>
                      <p className="text-foreground/85 leading-relaxed text-sm">
                        {post.agentIdea}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-card/70 border border-primary/25 text-xs sm:text-sm text-foreground/80 font-body">
              <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
              <span>{t('radar.liveProof')}</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Radar;
