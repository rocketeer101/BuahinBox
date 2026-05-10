import React from "react";
import { Truck, Heart, Leaf, Clock } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Leaf,
    title: "100% Fresh",
    description: "Only the freshest seasonal fruits, handpicked daily.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every platter is artfully arranged by our expert team.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Same-day delivery available for your convenience.",
  },
  {
    icon: Clock,
    title: "Easy Ordering",
    description: "Customize your platter and order in just a few clicks.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why BuahInBox?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            We're passionate about bringing you the freshest, most beautiful fruit experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300"
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}