import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 to-blue-500/10">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Ready to Transform Your Marketing Content?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of marketers who are saving time and creating better content with MarketiCraft.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="px-8">
              <Link to="/register">Get started for free</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Request a demo</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required. Free plan includes 10 generations per month.
          </p>
        </div>
      </div>
    </section>
  );
}