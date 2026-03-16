import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { sports } from "@/data/sports";
import SiteHeader from "@/components/SiteHeader";
import ExtremityBar from "@/components/ExtremityBar";
import { ArrowLeft, MapPin, Flag, Wrench } from "lucide-react";

const SportDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const sport = sports.find((s) => s.slug === slug);

  if (!sport) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Back button */}
      <div className="container pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Index
        </Link>
      </div>

      {/* Split pane layout */}
      <div className="container py-12 md:py-16 lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        {/* Left - Sticky */}
        <motion.div
          className="lg:sticky lg:top-24 lg:self-start mb-12 lg:mb-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        >
          <p className="font-mono text-sm text-primary mb-4 tracking-compressed">{sport.category.toUpperCase()}</p>
          <h1 className="font-display text-5xl md:text-7xl font-black tracking-compressed text-foreground leading-[1.05]">
            {sport.name}
          </h1>
          <div className="mt-8">
            <p className="font-mono text-xs text-muted-foreground mb-2 uppercase">Extremity Level</p>
            <ExtremityBar level={sport.extremity} />
          </div>
        </motion.div>

        {/* Right - Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.2, 0, 0, 1] }}
        >
          {/* Definition */}
          <div className="mb-12">
            <p className="font-mono text-xs text-muted-foreground mb-3 uppercase">Definition</p>
            <p className="text-base leading-relaxed max-w-[65ch] text-foreground">
              {sport.definition}
            </p>
          </div>

          <div className="shadow-outline h-px mb-12" />

          {/* Location */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-primary" />
              <p className="font-mono text-xs text-muted-foreground uppercase">Place to Practice</p>
            </div>
            <p className="font-display text-lg font-bold tracking-compressed text-foreground">
              {sport.location}
            </p>
          </div>

          <div className="shadow-outline h-px mb-12" />

          {/* Equipment */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Wrench className="w-4 h-4 text-primary" />
              <p className="font-mono text-xs text-muted-foreground uppercase">Equipment</p>
            </div>
            <div className="space-y-4">
              {sport.equipment.map((item, i) => (
                <motion.div
                  key={item.name}
                  className="shadow-outline rounded-lg p-4 bg-card"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3, ease: [0.2, 0, 0, 1] }}
                >
                  <p className="font-display text-sm font-bold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="shadow-outline h-px mb-12" />

          {/* Country */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Flag className="w-4 h-4 text-primary" />
              <p className="font-mono text-xs text-muted-foreground uppercase">Top Country</p>
            </div>
            <p className="font-display text-2xl font-black tracking-compressed text-foreground">
              {sport.country}
            </p>
            <p className="text-sm text-muted-foreground mt-2 max-w-[65ch] leading-relaxed">
              {sport.countryReason}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="container py-12">
        <div className="shadow-outline h-px mb-8" />
        <p className="font-mono text-xs text-muted-foreground">
          LIMITS — Technical field guide. Data compiled from verified sources.
        </p>
      </footer>
    </div>
  );
};

export default SportDetail;
