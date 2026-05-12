"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingDown, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-24 text-center md:py-32 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-8"
        >
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted/50 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            Stop overpaying for AI
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Audit your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">AI Spend</span> in minutes.
          </h1>
          
          <p className="text-lg text-muted-foreground sm:text-xl leading-relaxed">
            Startups lose thousands annually on overlapping AI subscriptions.
            Discover cheaper alternatives, consolidate tools, and cut your burn rate.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/audit">
              <Button size="lg" className="rounded-full px-8 h-12 text-base">
                Start Free Audit <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base">
                See How It Works
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="py-24 bg-muted/30">
        <div className="container px-4 max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">How it works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We analyze your current AI tools, compare them against the market, and give you actionable savings.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<TrendingDown className="h-10 w-10 text-blue-500" />}
              title="Find Overlaps"
              description="Paying for Claude Pro and ChatGPT Plus? We'll tell you which one to keep based on your team's use case."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Zap className="h-10 w-10 text-yellow-500" />}
              title="Cheaper Alternatives"
              description="Discover enterprise plans or API-based alternatives that cost a fraction of standard per-seat licenses."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Shield className="h-10 w-10 text-green-500" />}
              title="Instant Report"
              description="Get a beautifully formatted, shareable report with AI-generated insights to show your founders or finance team."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Social Proof / Examples */}
      <section className="py-24">
        <div className="container px-4 max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-12">Real savings for real teams</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border bg-card text-card-foreground shadow-sm"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-bold text-primary">S</span>
                </div>
                <div>
                  <h4 className="font-bold">Seed Stage Startup</h4>
                  <p className="text-sm text-muted-foreground">Team of 5</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                &quot;We were paying for Cursor, Copilot, and ChatGPT for every dev. The audit helped us consolidate to Cursor and API keys.&quot;
              </p>
              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="text-sm font-medium">Saved</span>
                <span className="text-green-500 font-bold">$2,400 / year</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border bg-card text-card-foreground shadow-sm"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <span className="font-bold text-blue-500">A</span>
                </div>
                <div>
                  <h4 className="font-bold">Agency</h4>
                  <p className="text-sm text-muted-foreground">Team of 12</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                &quot;Switched from per-seat Claude Pro to Anthropic API via a shared interface. Unbelievable cost reduction without losing quality.&quot;
              </p>
              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="text-sm font-medium">Saved</span>
                <span className="text-green-500 font-bold">$4,800 / year</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container px-4 max-w-2xl mx-auto space-y-8">
          <h2 className="text-3xl font-bold sm:text-5xl">Ready to cut your AI spend?</h2>
          <p className="text-lg opacity-90">
            Takes 2 minutes. No credit card required. Free forever.
          </p>
          <Link href="/audit" className="inline-block">
            <Button size="lg" variant="secondary" className="rounded-full px-8 h-14 text-lg text-primary">
              Start Free Audit
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center text-center p-6 space-y-4 rounded-2xl bg-background border shadow-sm"
    >
      <div className="p-3 bg-muted rounded-2xl">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
