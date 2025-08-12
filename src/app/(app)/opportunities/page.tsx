import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from "lucide-react";
import OpportunityRecommender from "@/components/opportunity-recommender";

const availableOpportunities = [
    { title: 'Stellar Blockchain Developer Bootcamp', description: 'Intensive 8-week bootcamp for aspiring smart contract developers on Soroban.', category: 'Training' },
    { title: 'Community Moderator Internship', description: 'Help manage and grow the Stellar East Africa online community. Part-time, remote.', category: 'Internship' },
    { title: 'DeFi Innovation Grant', description: 'Funding for innovative projects building DeFi solutions on the Stellar network.', category: 'Grant' },
    { title: 'University Outreach Lead', description: 'Lead efforts to establish Stellar clubs and communities in universities across Kenya.', category: 'Volunteer' },
    { title: 'Content Creator Scholarship', description: 'A scholarship for students passionate about creating educational content about blockchain and Stellar.', category: 'Scholarship' },
    { title: 'Soroban Smart Contract Auditing Workshop', description: 'Advanced workshop for experienced developers on securing Soroban smart contracts.', category: 'Training' },
];

// We stringify the opportunities to pass them to the client component.
const opportunitiesJsonString = JSON.stringify(availableOpportunities.map(op => ({
    title: op.title,
    description: op.description,
    category: op.category,
})));

export default function OpportunitiesPage() {
    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Opportunities Hub</h1>
                <p className="text-muted-foreground">Discover scholarships, internships, grants, and training programs tailored for you.</p>
            </div>

            <OpportunityRecommender availableOpportunities={opportunitiesJsonString} />
            
            <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">All Available Opportunities</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {availableOpportunities.map(op => (
                        <Card key={op.title} className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="flex items-start gap-3">
                                    <span className="p-2 bg-yellow-400/20 rounded-lg mt-1">
                                      <Sparkles className="h-5 w-5 text-yellow-500" />
                                    </span>
                                    {op.title}
                                </CardTitle>
                                <CardDescription>{op.category}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground">{op.description}</p>
                            </CardContent>
                             <CardFooter>
                                <Button variant="secondary" className="w-full">
                                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
