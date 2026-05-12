"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Share2, DollarSign, TrendingDown, AlertCircle, Copy, Check } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface AuditData {
  audit: {
    teamSize: number;
    primaryUseCase: string;
    totalMonthlySpend: number;
    totalMonthlySavings: number;
    totalAnnualSavings: number;
    aiSummary: string;
    slug: string;
  };
  tools: Array<{
    _id: string;
    toolName: string;
    currentPlan: string;
    monthlySpend: number;
    seats: number;
    recommendationAction: string;
    recommendedAlternative: string | null;
    savings: number;
    reasoning: string;
  }>;
}

export default function ResultsPage() {
  const { slug } = useParams();
  const [data, setData] = useState<AuditData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchAudit = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/audits/${slug}`);
        if (response.data.success) {
          setData(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching audit:", error);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchAudit();
  }, [slug]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="container max-w-5xl mx-auto py-12 px-4 space-y-8">
        <Skeleton className="h-12 w-64 mx-auto" />
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mx-auto py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Audit Not Found</h1>
        <p className="text-muted-foreground mb-8">The requested audit report does not exist or has been removed.</p>
        <Button onClick={() => window.location.href = '/'}>Go Home</Button>
      </div>
    );
  }

  const { audit, tools } = data;

  return (
    <div className="container max-w-5xl mx-auto py-12 px-4 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Spend Report</h1>
          <p className="text-muted-foreground">Analysis for team of {audit.teamSize} ({audit.primaryUseCase})</p>
        </div>
        <Button variant="outline" onClick={copyLink}>
          {copied ? <Check className="mr-2 h-4 w-4 text-green-500" /> : <Share2 className="mr-2 h-4 w-4" />}
          {copied ? "Copied Link" : "Share Report"}
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-muted/50 border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <DollarSign className="mr-1 h-4 w-4" /> Current Monthly Spend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">${audit.totalMonthlySpend.toLocaleString()}</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-primary/10 border-primary/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary/10 to-transparent" />
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-primary flex items-center">
                <TrendingDown className="mr-1 h-4 w-4" /> Monthly Savings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">${audit.totalMonthlySavings.toLocaleString()}</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="bg-green-500/10 border-green-500/20 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center">
                <DollarSign className="mr-1 h-4 w-4" /> Annual Savings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">${audit.totalAnnualSavings.toLocaleString()}</div>
              <p className="text-xs text-green-600/80 mt-1">If all recommendations are applied</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* AI Summary */}
      {audit.aiSummary && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="border-primary/20 bg-card">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <span className="h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
                AI Consultant Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{audit.aiSummary}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recommendations */}
      <div className="space-y-4 pt-4">
        <h2 className="text-2xl font-bold">Tool Breakdown & Recommendations</h2>
        
        <div className="grid gap-4">
          {tools.map((tool, index) => (
            <motion.div 
              key={tool._id} 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: 0.5 + (index * 0.1) }}
            >
              <Card className={tool.recommendationAction !== 'Keep' ? 'border-amber-500/30 bg-amber-500/5' : ''}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg">{tool.toolName}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-muted border">
                          {tool.currentPlan} plan
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {tool.seats} seats · ${tool.monthlySpend}/mo total
                      </p>
                    </div>
                    
                    <div className="flex flex-col md:items-end space-y-2">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium inline-flex items-center w-fit
                        ${tool.recommendationAction === 'Keep' ? 'bg-green-500/20 text-green-500' : 
                          tool.recommendationAction === 'Downgrade' ? 'bg-blue-500/20 text-blue-500' : 
                          'bg-amber-500/20 text-amber-500'}`}>
                        {tool.recommendationAction === 'Keep' && <Check className="w-4 h-4 mr-1" />}
                        {tool.recommendationAction !== 'Keep' && <AlertCircle className="w-4 h-4 mr-1" />}
                        {tool.recommendationAction}
                        {tool.recommendedAlternative && ` to ${tool.recommendedAlternative}`}
                      </div>
                      {tool.savings > 0 && (
                        <span className="text-sm font-bold text-green-500">Save ${tool.savings}/mo</span>
                      )}
                    </div>
                  </div>
                  
                  {tool.recommendationAction !== 'Keep' && (
                    <div className="mt-4 pt-4 border-t text-sm text-muted-foreground flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <p>{tool.reasoning}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      
      {audit.totalMonthlySavings >= 500 && (
        <Card className="bg-primary text-primary-foreground mt-12 border-none">
          <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-2">High Savings Potential Detected</h3>
              <p className="opacity-90 max-w-xl">You can save over $500/month by optimizing your AI stack. Want help migrating or renegotiating enterprise contracts?</p>
            </div>
            <Button size="lg" variant="secondary" className="whitespace-nowrap rounded-full">
              Book Free Consultation
            </Button>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
