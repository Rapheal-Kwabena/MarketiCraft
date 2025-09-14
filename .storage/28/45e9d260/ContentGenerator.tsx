import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { allTemplates, goals, industries, platforms, tones, contentLengths } from "@/lib/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { ContentRequest } from "@/types";
import { ArrowRight, Loader2 } from "lucide-react";

// Define the form schema
const formSchema = z.object({
  template: z.string().min(1, "Please select a template"),
  topic: z.string().min(2, "Topic is required"),
  audience: z.string().min(2, "Target audience is required"),
  goal: z.string().min(1, "Please select a content goal"),
  platform: z.string().min(1, "Please select a platform"),
  toneVoice: z.string().min(1, "Please select a tone"),
  contentLength: z.string().min(1, "Please select a content length"),
  keywords: z.string(),
  industry: z.string().min(1, "Please select an industry"),
  additionalInfo: z.string().optional(),
});

export default function ContentGenerator() {
  const [searchParams] = useSearchParams();
  const templateIdFromUrl = searchParams.get("template");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState("generate");

  // Initialize the form
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      template: templateIdFromUrl || "",
      topic: "",
      audience: "",
      goal: "",
      platform: "",
      toneVoice: "",
      contentLength: "",
      keywords: "",
      industry: "",
      additionalInfo: "",
    },
  });

  // Update template when URL param changes
  useEffect(() => {
    if (templateIdFromUrl) {
      form.setValue("template", templateIdFromUrl);
      
      // Also set platform based on the selected template
      const selectedTemplate = allTemplates.find(t => t.id === templateIdFromUrl);
      if (selectedTemplate && selectedTemplate.platforms.length > 0) {
        form.setValue("platform", selectedTemplate.platforms[0]);
      }
    }
  }, [templateIdFromUrl, form]);

  // Handle form submission
  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsGenerating(true);

      // Convert keywords string to array
      const keywordsArray = values.keywords
        .split(",")
        .map(keyword => keyword.trim())
        .filter(keyword => keyword.length > 0);

      // Prepare the request payload
      const contentRequest: ContentRequest = {
        ...values,
        keywords: keywordsArray,
      };

      console.log("Content generation request:", contentRequest);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Mock response for demo purposes
      setGeneratedContent(generateMockContent(contentRequest));
      setIsGenerating(false);
      setActiveTab("refine");
    } catch (error) {
      console.error("Error generating content:", error);
      setIsGenerating(false);
    }
  }

  // Generate mock content based on the request
  function generateMockContent(request: ContentRequest): string {
    const { template, topic, audience, goal, platform, toneVoice } = request;
    
    const selectedTemplate = allTemplates.find(t => t.id === template);
    const templateName = selectedTemplate?.name || "Content";
    
    if (template === "instagram-post") {
      return `✨ NEW ARRIVAL ALERT! ✨\n\nIntroducing our game-changing ${topic} that's transforming how ${audience} approach their daily challenges!\n\n🔥 Features that make a difference:\n• Seamless integration with your existing workflow\n• Time-saving automation that gives you hours back\n• Intuitive design that requires zero learning curve\n\nDon't just take our word for it! @happycustomer says "This has completely revolutionized my process. I can't imagine going back!"\n\nLimited time offer: Get 20% off with code INSTA20 (link in bio)\n\n#${topic.replace(/\s+/g, '')} #Innovation #GameChanger #MustHave #ProductLaunch #${audience.replace(/\s+/g, '')}`;
    } else if (template === "linkedin-post") {
      return `I'm excited to share some thoughts on ${topic} that's been transforming the industry lately.\n\nAs professionals in this space, we've all faced the challenge of [common pain point]. For ${audience}, this has been particularly frustrating.\n\nHere's what I've learned works:\n\n1. Start with clear objectives\n2. Focus on measurable outcomes\n3. Iterate based on feedback\n4. Scale what works, abandon what doesn't\n5. Always keep your ${audience} at the center\n\nThe companies implementing these strategies are seeing 3x better results than their competitors.\n\nWhat strategies have worked for you? I'd love to hear your experiences in the comments.\n\n#${topic.replace(/\s+/g, '')} #ProfessionalDevelopment #IndustryInsights`;
    } else if (template === "blog-article") {
      return `# The Ultimate Guide to ${topic}: What Every ${audience} Needs to Know\n\n## Introduction\n\nIn today's fast-paced world, understanding ${topic} has become more crucial than ever for ${audience}. Whether you're just getting started or looking to deepen your expertise, this comprehensive guide will walk you through everything you need to know.\n\n## Why ${topic} Matters Now\n\nThe landscape has changed dramatically in recent years. With technological advancements and shifting market demands, ${audience} who don't adapt quickly find themselves falling behind. Here's why this matters more than ever:\n\n- Increased competition requires new strategies\n- Customer expectations have evolved\n- New tools have created opportunities for innovation\n- Market leaders are already leveraging these approaches\n\n## Key Strategies for Success\n\n### 1. Begin with a Clear Foundation\n\nBefore diving in, it's essential to establish a solid understanding of the core principles. This means...\n\n### 2. Implement Data-Driven Decision Making\n\nThe most successful ${audience} don't rely on hunches. Instead, they...\n\n### 3. Focus on Continuous Improvement\n\nThis isn't a one-and-done effort. The most successful practitioners...\n\n## Common Pitfalls to Avoid\n\nEven experienced professionals make these mistakes. Here's how to avoid them...\n\n## Conclusion\n\n${topic} represents both a challenge and an opportunity for today's ${audience}. By following the strategies outlined in this guide, you'll be well-positioned to stay ahead of the curve and achieve remarkable results.\n\n*[This is where you'd continue with more detailed content for each section]*`;
    } else if (template === "twitter-thread") {
      return `1/ I've spent the last 3 months researching ${topic} and how it impacts ${audience}. Here's what I've learned 🧵\n\n2/ First, the landscape is changing faster than most realize. 73% of industry leaders say they're investing heavily in this area for 2025.\n\n3/ The biggest mistake I see? People treat ${topic} as a one-time project rather than an ongoing strategic initiative.\n\n4/ Here's the framework that's working best right now:\n- Analyze current performance\n- Identify specific opportunity gaps\n- Test new approaches in small batches\n- Scale what works, ruthlessly abandon what doesn't\n\n5/ Case study: One ${audience} implemented this approach and saw a 43% increase in key metrics within just 60 days.\n\n6/ The tools that are making the biggest difference:\n- [Tool 1]\n- [Tool 2]\n- [Tool 3]\n\n7/ Want to learn more? I've put together a free guide that dives deeper into each of these points. Link in my bio!\n\n8/ What questions do you have about ${topic}? Reply below and I'll answer the best ones in my newsletter next week.`;
    } else if (template === "email-newsletter") {
      return `Subject: [New Insights] Transform Your Approach to ${topic}\n\nHi [Name],\n\nI hope this email finds you well. This month, we're diving deep into ${topic} and how it's creating new opportunities for ${audience} like you.\n\nINSIDE THIS ISSUE:\n\n🔍 INDUSTRY SPOTLIGHT\nOur recent survey of 500+ professionals revealed that 68% are prioritizing ${topic} in their 2025 strategy. Are you among them? Here's what the leaders are doing differently...\n\n💡 EXPERT TIPS\nWe interviewed 5 industry experts about their approach to ${topic}. Their consensus? Start with these three actions:\n1. Begin with a clear audit of your current position\n2. Identify specific metrics that matter to your goals\n3. Implement small, measurable experiments before scaling\n\n🛠️ TOOLS & RESOURCES\nOur team has curated the top tools that are making a difference:\n- [Tool recommendation 1]\n- [Tool recommendation 2]\n- [Resource recommendation]\n\n📅 UPCOMING EVENTS\nJoin us for our free webinar "Mastering ${topic} for ${audience}" on August 15th. Register here: [LINK]\n\n📚 RECOMMENDED READING\nOur top pick this month is "[Relevant Book Title]" which provides a practical framework for implementing these concepts.\n\nWant more insights like these? Forward this email to a colleague who would benefit!\n\nUntil next time,\n[Your Name]\n\nP.S. Reply to this email with your biggest question about ${topic}, and we might feature it in our next newsletter!`;
    }
    
    // Default response
    return `# ${templateName}: ${topic}\n\nThis engaging content is crafted specifically for ${audience}, with the goal of ${goal}, in a ${toneVoice} tone.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;
  }

  return (
    <DashboardShell>
      <PageHeader 
        heading="Content Generator" 
        subheading="Create AI-powered marketing content"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="generate">Generate</TabsTrigger>
              <TabsTrigger value="refine" disabled={!generatedContent}>Refine</TabsTrigger>
              <TabsTrigger value="publish" disabled={!generatedContent}>Publish</TabsTrigger>
            </TabsList>
            <TabsContent value="generate" className="space-y-4">
              <Card className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="template"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Template</FormLabel>
                            <Select 
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a template" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {allTemplates.map((template) => (
                                  <SelectItem key={template.id} value={template.id}>
                                    {template.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="topic"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Topic/Subject</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., Digital Marketing Trends" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="audience"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Target Audience</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., Small Business Owners" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="goal"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Content Goal</FormLabel>
                              <Select 
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a goal" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {goals.map((goal) => (
                                    <SelectItem key={goal.value} value={goal.value}>
                                      {goal.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="platform"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Platform</FormLabel>
                              <Select 
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a platform" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {platforms.map((platform) => (
                                    <SelectItem key={platform.value} value={platform.value}>
                                      {platform.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <Separator />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="toneVoice"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Tone & Voice</FormLabel>
                              <Select 
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a tone" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {tones.map((tone) => (
                                    <SelectItem key={tone.value} value={tone.value}>
                                      {tone.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="contentLength"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Content Length</FormLabel>
                              <Select 
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a length" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {contentLengths.map((length) => (
                                    <SelectItem key={length.value} value={length.value}>
                                      {length.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="keywords"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Keywords</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., marketing, strategy, ROI (comma separated)" {...field} />
                              </FormControl>
                              <FormDescription>
                                Separate keywords with commas
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="industry"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Industry/Niche</FormLabel>
                              <Select 
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select an industry" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {industries.map((industry) => (
                                    <SelectItem key={industry.value} value={industry.value}>
                                      {industry.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="additionalInfo"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Additional Information</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Any specific points to include, context, or special instructions"
                                className="min-h-[100px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full" disabled={isGenerating}>
                      {isGenerating ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          Generate Content
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </Card>
            </TabsContent>
            
            <TabsContent value="refine" className="space-y-4">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Refine Your Content</h2>
                <div className="mb-4">
                  <Textarea 
                    value={generatedContent} 
                    onChange={(e) => setGeneratedContent(e.target.value)}
                    className="min-h-[400px] font-mono"
                  />
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setActiveTab("generate")}>
                    Back to Generate
                  </Button>
                  <Button onClick={() => setActiveTab("publish")}>
                    Continue to Publish
                  </Button>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="publish" className="space-y-4">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Publish Your Content</h2>
                <div className="mb-6">
                  <div className="bg-muted p-4 rounded-md mb-4">
                    <pre className="whitespace-pre-wrap">{generatedContent}</pre>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Save as Project
                      </label>
                      <Input placeholder="Project Title" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Scheduling
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Publish now" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="now">Publish now</SelectItem>
                          <SelectItem value="later">Schedule for later</SelectItem>
                          <SelectItem value="draft">Save as draft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setActiveTab("refine")}>
                    Back to Refine
                  </Button>
                  <Button>
                    Publish Content
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="space-y-6">
          <Card className="p-4">
            <h3 className="font-medium mb-2">Tips for Great Content</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Be specific with your audience description
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Include relevant keywords for SEO
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Match your tone to your brand voice
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                Add examples or data points in additional info
              </li>
            </ul>
          </Card>
          
          <Card className="p-4">
            <h3 className="font-medium mb-2">Content Credits</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Used this month</span>
                <span className="font-medium">352/500</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full" 
                  style={{ width: '70%' }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Professional plan includes 500 content generations per month
              </p>
            </div>
          </Card>
          
          <Card className="p-4">
            <h3 className="font-medium mb-2">Recently Generated</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:underline block">Summer Campaign Email</a>
                <span className="text-xs text-muted-foreground">Email • 2 hours ago</span>
              </li>
              <li>
                <a href="#" className="hover:underline block">Product Launch Tweet</a>
                <span className="text-xs text-muted-foreground">Twitter • Yesterday</span>
              </li>
              <li>
                <a href="#" className="hover:underline block">Customer Story Blog</a>
                <span className="text-xs text-muted-foreground">Blog • 3 days ago</span>
              </li>
            </ul>
            <Button variant="ghost" size="sm" className="w-full mt-2">
              View History
            </Button>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}