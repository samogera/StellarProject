'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getOpportunityRecommendations } from '@/ai/flows/opportunity-recommendations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  interests: z.string().min(10, 'Please describe your interests in more detail.'),
  qualifications: z.string().min(10, 'Please describe your qualifications in more detail.'),
});

type OpportunityRecommenderProps = {
  availableOpportunities: string;
};

export default function OpportunityRecommender({ availableOpportunities }: OpportunityRecommenderProps) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: '',
      qualifications: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setRecommendations(null);
    try {
      const result = await getOpportunityRecommendations({
        ...values,
        opportunities: availableOpportunities,
      });
      setRecommendations(result.recommendations);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get recommendations. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="bg-background/80 border-dashed border-2 border-accent/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-accent" />
            AI-Powered Recommendations
        </CardTitle>
        <CardDescription>
          Tell us about yourself and we'll find the best opportunities for you from our list.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Your Interests</FormLabel>
                    <FormControl>
                        <Textarea rows={4} placeholder="e.g., DeFi, smart contracts, community building, content creation..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="qualifications"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Your Qualifications</FormLabel>
                    <FormControl>
                        <Textarea rows={4} placeholder="e.g., Software developer with experience in Rust, marketing student, event organizer..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                <Sparkles className="mr-2 h-4 w-4" />
                Get Recommendations
                </>
              )}
            </Button>
          </form>
        </Form>
        {loading && (
            <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-4">
                    <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-[250px] animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-[200px] animate-pulse"></div>
                    </div>
                </div>
            </div>
        )}
        {recommendations && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">Here are your personalized recommendations:</h3>
            <div className="prose prose-sm max-w-none p-4 bg-muted/50 rounded-lg whitespace-pre-wrap font-sans">
              {recommendations}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
