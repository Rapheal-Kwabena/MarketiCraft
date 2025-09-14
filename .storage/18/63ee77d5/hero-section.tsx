import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-10"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Generate Compelling Marketing Content in Seconds
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            MarketiCraft helps marketers, entrepreneurs, and content creators produce high-quality marketing materials with AI — across multiple platforms and formats.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/register">Start for free</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/templates">Explore templates</Link>
            </Button>
          </div>
        </motion.div>

        {/* Dashboard preview image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative w-full max-w-5xl mt-8"
        >
          <div className="rounded-lg border bg-background shadow-xl overflow-hidden">
            <div className="p-1">
              <img
                src="/assets/dashboard-preview.png"
                alt="MarketiCraft Dashboard"
                className="rounded-md w-full h-auto"
                onError={(e) => {
                  // Fallback if image doesn't exist
                  e.currentTarget.src = "https://placehold.co/1200x675/e4e9f7/485eff?text=MarketiCraft+Dashboard+Preview";
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}