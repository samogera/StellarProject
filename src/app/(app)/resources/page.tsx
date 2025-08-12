import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Download, ExternalLink } from "lucide-react";
import Image from "next/image";

const resources = [
  { title: 'Stellar Logo Pack', description: 'Official logos in various formats.', type: 'Assets', image: 'logo brand' },
  { title: 'Event Banner Templates', description: 'Editable templates for your event banners.', type: 'Assets', image: 'design template' },
  { title: 'Intro to Stellar Deck', description: 'Presentation slides for introducing Stellar.', type: 'Templates', image: 'presentation slides' },
  { title: 'Soroban Tutorial Series', description: 'Video tutorials for learning Soroban.', type: 'Education', image: 'video play' },
  { title: 'Event Hosting Guide', description: 'A complete toolkit for hosting successful events.', type: 'Toolkit', image: 'checklist guide' },
  { title: 'Marketing Best Practices', description: 'Tips for promoting your events and content.', type: 'Education', image: 'marketing chart' },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Resource Hub</h1>
        <p className="text-muted-foreground">A curated library of assets, templates, and educational materials.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <Card key={resource.title} className="flex flex-col">
            <CardHeader>
              <div className="aspect-video relative mb-4">
                <Image src={`https://placehold.co/600x400.png`} fill alt={resource.title} className="rounded-md object-cover" data-ai-hint={resource.image} />
              </div>
              <CardTitle>{resource.title}</CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <CardFooter>
              <Button className="w-full">
                {resource.type === 'Education' ? <ExternalLink className="mr-2" /> : <Download className="mr-2" />}
                {resource.type === 'Education' ? 'Watch Now' : 'Download'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
