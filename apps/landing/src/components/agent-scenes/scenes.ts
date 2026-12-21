import { Campaign } from "./Campaign.tsx";
import { Candidates } from "./Candidates.tsx";
import { Pulse } from "./Pulse.tsx";
import { Search } from "./Search.tsx";
import { Support } from "./Support.tsx";
import { Traffic } from "./Traffic.tsx";
import { Offer } from "./Offer.tsx";
import { Quotes } from "./Quotes.tsx";
import { Ownership } from "./Ownership.tsx";
import { Radar } from "./Radar.tsx";
import { Signature } from "./Signature.tsx";

export const scenes = {
  "growth-officer": Campaign,
  "candidate-screen": Candidates,
  "business-pulse": Pulse,
  "seo-war-room": Search,
  "customer-copilot": Support,
  "business-dashboard": Traffic,
  "offer-letter": Offer,
  "procurement-officer": Quotes,
  "cap-table-officer": Ownership,
  "brand-radar": Radar,
  "signature-generator": Signature,
};
