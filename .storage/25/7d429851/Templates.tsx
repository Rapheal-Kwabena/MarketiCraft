import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Star } from "lucide-react";
import { allTemplates, contentCategories } from "@/lib/constants";
import { ContentTemplate } from "@/types";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

function TemplateCard({ template }: { template: ContentTemplate }) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader className="p-4">
        <CardTitle className="text-lg flex items-center justify-between">
          {template.name}
          {template.popular && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />}
        </CardTitle>
        <CardDescription>{template.description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex flex-wrap gap-2 mb-4">
          {template.platforms.map((platform) => (
            <Badge key={platform} variant="outline">{platform}</Badge>
          ))}
          {template.new && <Badge variant="secondary">New</Badge>}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="default">
          <Link to={`/create?template=${template.id}`}>
            Use Template
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function Templates() {
  return (
    <DashboardShell>
      <PageHeader 
        heading="Templates" 
        subheading="Choose a template to start creating content"
      >
        <Button asChild>
          <Link to="/create">
            <Plus className="mr-2 h-4 w-4" />
            Create From Scratch
          </Link>
        </Button>
      </PageHeader>

      <div className="flex items-center mb-6">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search templates..."
            className="w-full pl-8"
          />
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="popular">Popular</TabsTrigger>
          {contentCategories.slice(0, 4).map((category) => (
            <TabsTrigger key={category.id} value={category.id} className="hidden md:flex">
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="popular" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allTemplates.filter((t) => t.popular).map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </TabsContent>
        {contentCategories.slice(0, 4).map((category) => (
          <TabsContent key={category.id} value={category.id} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTemplates.filter((t) => t.category === category.id).map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </DashboardShell>
  );
}