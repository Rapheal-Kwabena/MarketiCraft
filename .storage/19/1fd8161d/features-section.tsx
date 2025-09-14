import { motion } from "framer-motion";
import { CheckCircle, Code, PenTool, BarChart, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: <Zap className="h-10 w-10" />,
    title: "Advanced Content Generation",
    description: "Create compelling content for social media, email, blogs, and ads with AI tailored to your brand voice and goals.",
  },
  {
    icon: <PenTool className="h-10 w-10" />,
    title: "Intelligent Content Editor",
    description: "Our smart editor provides real-time suggestions to improve readability, engagement, and conversion rates.",
  },
  {
    icon: <CheckCircle className="h-10 w-10" />,
    title: "Brand Voice & Consistency",
    description: "Train the AI on your brand's unique voice and style to maintain consistency across all marketing channels.",
  },
  {
    icon: <BarChart className="h-10 w-10" />,
    title: "Performance Analytics",
    description: "Track and analyze your content performance with detailed insights and optimization recommendations.",
  },
  {
    icon: <Users className="h-10 w-10" />,
    title: "Team Collaboration",
    description: "Streamline your workflow with role-based permissions, feedback tools, and approval processes.",
  },
  {
    icon: <Code className="h-10 w-10" />,
    title: "Multi-Platform Publishing",
    description: "Format and publish your content directly to social media, email platforms, and your website.",
  },
];

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

function FeatureCard({ icon, title, description, className }: FeatureCardProps) {
  return (
    <div className={cn(
      "flex flex-col p-6 bg-background rounded-lg border shadow-sm",
      className
    )}>
      <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            All-in-One Marketing Content Solution
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to create, optimize, and publish high-converting marketing content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}