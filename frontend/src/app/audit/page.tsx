"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useAuditStore } from "@/store/auditStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, ArrowRight, Loader2 } from "lucide-react";
import api from "@/lib/api";
import axios from "axios";

const toolOptions = [
  "Cursor", "GitHub Copilot", "Claude", "ChatGPT", 
  "Anthropic API", "OpenAI API", "Gemini", "Windsurf", "v0"
];

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  companyName: z.string().optional(),
  teamSize: z.number().min(1, { message: "Team size must be at least 1." }),
  primaryUseCase: z.enum(["coding", "writing", "research", "data", "mixed"]),
  tools: z.array(z.object({
    toolName: z.string().min(1, { message: "Please select a tool." }),
    currentPlan: z.string().min(1, { message: "Please enter the current plan." }),
    monthlySpend: z.number().min(0, { message: "Monthly spend cannot be negative." }),
    seats: z.number().min(1, { message: "Seats must be at least 1." }),
  })).min(1, { message: "Please add at least one tool." })
});

type FormValues = z.infer<typeof formSchema>;

export default function AuditFormPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Zustand state (for loading initial values if returning to form)
  const { tools, teamSize, primaryUseCase, lead, reset } = useAuditStore();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: lead?.email || "",
      companyName: lead?.companyName || "",
      teamSize: teamSize,
      primaryUseCase: primaryUseCase,
      tools: tools.length > 0 ? tools : [{ toolName: "", currentPlan: "Pro", monthlySpend: 20, seats: 1 }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "tools"
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const payload = {
        lead: {
          email: data.email,
          companyName: data.companyName,
          teamSize: data.teamSize
        },
        teamSize: data.teamSize,
        primaryUseCase: data.primaryUseCase,
        tools: data.tools
      };

      const response = await api.post("/api/audits", payload);
      
      if (response.data.success) {
        reset(); // Clear local storage on success
        router.push(`/results/${response.data.slug}`);
      } else {
        setError("Failed to create audit. Please try again.");
      }
    } catch (err: unknown) {
      console.error(err);
      let errorMessage = "An error occurred while submitting the audit.";
      if (axios.isAxiosError(err)) {
        errorMessage = err.response?.data?.message || errorMessage;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Audit Your AI Spend</h1>
        <p className="text-muted-foreground">Enter your current AI tools and team details to get a personalized savings report.</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Company Details */}
        <Card>
          <CardHeader>
            <CardTitle>Team Details</CardTitle>
            <CardDescription>Tell us a bit about your team and how you use AI.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">Work Email <span className="text-red-500">*</span></Label>
              <Input id="email" type="email" placeholder="you@company.com" {...form.register("email")} />
              {form.formState.errors.email && <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input id="companyName" placeholder="Acme Corp" {...form.register("companyName")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="teamSize">Total Team Size <span className="text-red-500">*</span></Label>
              <Input id="teamSize" type="number" min="1" {...form.register("teamSize", { valueAsNumber: true })} />
              {form.formState.errors.teamSize && <p className="text-sm text-red-500">{form.formState.errors.teamSize.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="primaryUseCase">Primary AI Use Case <span className="text-red-500">*</span></Label>
              <Select 
                onValueChange={(value) => form.setValue("primaryUseCase", value as FormValues['primaryUseCase'])} 
                defaultValue={form.getValues("primaryUseCase")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a use case" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="coding">Software Development / Coding</SelectItem>
                  <SelectItem value="writing">Content / Copywriting</SelectItem>
                  <SelectItem value="research">Research / Analysis</SelectItem>
                  <SelectItem value="data">Data Processing</SelectItem>
                  <SelectItem value="mixed">Mixed / General Use</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tools */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>AI Subscriptions</CardTitle>
              <CardDescription>List all the AI tools your team is currently paying for.</CardDescription>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={() => append({ toolName: "", currentPlan: "Pro", monthlySpend: 20, seats: 1 })}>
              <Plus className="mr-2 h-4 w-4" /> Add Tool
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {fields.length === 0 && (
              <div className="text-center p-8 border border-dashed rounded-lg text-muted-foreground">
                No tools added yet. Click &quot;Add Tool&quot; to get started.
              </div>
            )}
            {form.formState.errors.tools?.root && (
               <p className="text-sm text-red-500">{form.formState.errors.tools.root.message}</p>
            )}

            {fields.map((field, index) => (
              <div key={field.id} className="grid md:grid-cols-12 gap-4 items-end border p-4 rounded-lg bg-muted/20 relative group">
                <div className="md:col-span-3 space-y-2">
                  <Label>Tool Name</Label>
                  <Select 
                    onValueChange={(value) => form.setValue(`tools.${index}.toolName`, value)}
                    defaultValue={form.getValues(`tools.${index}.toolName`)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select tool" />
                    </SelectTrigger>
                    <SelectContent>
                      {toolOptions.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {form.formState.errors.tools?.[index]?.toolName && <p className="text-sm text-red-500">{form.formState.errors.tools[index]?.toolName?.message}</p>}
                </div>
                
                <div className="md:col-span-3 space-y-2">
                  <Label>Plan (e.g., Pro, Teams)</Label>
                  <Input placeholder="Pro" {...form.register(`tools.${index}.currentPlan`)} />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <Label>Seats</Label>
                  <Input type="number" min="1" {...form.register(`tools.${index}.seats`, { valueAsNumber: true })} />
                </div>

                <div className="md:col-span-3 space-y-2">
                  <Label>Monthly Spend ($)</Label>
                  <Input type="number" min="0" step="0.01" {...form.register(`tools.${index}.monthlySpend`, { valueAsNumber: true })} />
                </div>

                <div className="md:col-span-1 flex justify-center pb-2">
                  <Button type="button" variant="ghost" size="icon" className="text-red-500 hover:bg-red-500/10" onClick={() => remove(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="flex flex-col items-stretch space-y-4 pt-6 border-t">
            {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-md text-sm">{error}</div>}
            
            <Button type="submit" size="lg" className="w-full text-lg h-14" disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Audit...</> : <>Generate Savings Report <ArrowRight className="ml-2 h-5 w-5" /></>}
            </Button>
          </CardFooter>
        </Card>

      </form>
    </div>
  );
}
