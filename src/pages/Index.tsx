import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { sports } from "@/data/sports";
import SiteHeader from "@/components/SiteHeader";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero Definition */}
      <section className="container py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
        >
          <p className="font-mono text-sm text-primary mb-6 tracking-compressed">DEFINITION</p>
          <h1 className="font-display text-5xl md:text-7xl font-black tracking-compressed text-foreground leading-[1.05] max-w-[18ch]">
            Extreme Sports
          </h1>
          <p className="mt-8 text-base md:text-lg leading-relaxed max-w-[65ch] text-muted-foreground">
            Competitive or recreational activities characterized by high speeds, significant physical exertion, and a high degree of inherent risk. These disciplines demand specialized gear and exceptional cognitive focus to mitigate the margin of error.
          </p>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="container">
        <div className="shadow-outline h-px" />
      </div>

      {/* Sport List */}
      <section className="container py-16">
        <p className="font-mono text-sm text-primary mb-8 tracking-compressed">INDEX — {sports.length} DISCIPLINES</p>
        <div className="flex flex-col">
          {sports.map((sport, index) => (
            <Link key={sport.slug} to={`/sport/${sport.slug}`}>
              <motion.div
                className="group flex items-center justify-between py-5 px-4 -mx-4 rounded-lg transition-all duration-200 hover:bg-muted"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3, ease: [0.2, 0, 0, 1] }}
                whileHover={{ x: 16 }}
              >
                <div className="flex items-center gap-6">
                  <span className="font-mono text-sm text-muted-foreground tabular w-8">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="font-display text-lg md:text-xl font-bold tracking-compressed text-foreground">
                      {sport.name}
                    </span>
                    <span className="ml-3 font-mono text-sm text-primary">{sport.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-muted-foreground tabular hidden md:block">
                    {sport.extremity}/10
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                </div>
              </motion.div>
              {index < sports.length - 1 && <div className="shadow-outline h-px" />}
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="container py-12">
        <div className="shadow-outline h-px mb-8" />
        <p className="font-mono text-xs text-muted-foreground">
          LIMITS — Technical field guide. Data compiled from verified sources. No adjectives.
        </p>
      </footer>
    </div>
  );
};

export default Index;
