import { CLIENTS, getClient, type Client } from "./clients";

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  category: string;
  specialty: string;
  location: string;
  summary: string;
  deliverables: string[];
  impact: string;
}

function toLegacyCaseStudy(c: Client): CaseStudy {
  return {
    slug: c.slug,
    client: c.name,
    title: c.h1,
    category: c.serviceTags.join(", "),
    specialty: c.focus,
    location: c.location,
    summary: c.cardSummary,
    deliverables: c.deliverables,
    impact: c.outcome,
  };
}

export const CASE_STUDIES: CaseStudy[] = CLIENTS.map(toLegacyCaseStudy);

export function getCaseStudy(slug?: string): CaseStudy | undefined {
  const found = getClient(slug);
  return found ? toLegacyCaseStudy(found) : undefined;
}
