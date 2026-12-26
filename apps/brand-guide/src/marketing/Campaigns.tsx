import { Button } from "@repo/ui/components/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/components/tabs";
import { Section } from "@/guide/Section.tsx";
import { CampaignCard } from "@/marketing/CampaignCard.tsx";
import { campaignSets } from "@/marketing/campaigns.ts";

export function Campaigns() {
  return (
    <Section
      id="campaigns"
      title="Campaign graphics"
      text="The kit's 26 graphics with their planned captions. All are drafts: check the offer and the link before posting. Edit opens one in the studio, to change its words, size or theme."
    >
      <Button asChild size="sm" className="mb-6">
        <a href="#studio">Open the studio</a>
      </Button>
      <Tabs defaultValue="general">
        <TabsList aria-label="Campaign sets">
          {campaignSets.map((set) => (
            <TabsTrigger key={set.id} value={set.id}>
              {set.title} ({set.campaigns.length})
            </TabsTrigger>
          ))}
        </TabsList>
        {campaignSets.map((set) => (
          <TabsContent key={set.id} value={set.id}>
            <div className="columns-3 gap-[18px] max-[1000px]:columns-2 max-[640px]:columns-1">
              {set.campaigns.map((campaign) => (
                <CampaignCard key={campaign.file} campaign={campaign} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
