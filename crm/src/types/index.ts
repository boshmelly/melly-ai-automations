export type LeadStatus = 'Lead' | 'Contacted' | 'Engaged' | 'Qualified' | 'Outreach Sent' | 'Closed';
export type WebsiteStatus = 'none' | 'poor' | 'good';
export type Tier = 'hot' | 'warm' | 'cold';

export interface Lead {
  id: string;
  business_name: string;
  contact_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  status: LeadStatus;
  website_status: WebsiteStatus;
  services: string; // JSON string
  google_reviews: number;
  gbp_rating: number;
  notes: string;
  tier: Tier;
  personalised_slug: string;
  created_at: string;
  updated_at: string;
}

export interface Outreach {
  id: string;
  lead_id: string;
  type: 'postal' | 'email' | 'qr';
  sent_at: string;
  responded: boolean;
  notes: string;
}

export interface LandingPage {
  id: string;
  lead_id: string;
  url: string;
  qr_code_path: string;
  generated_at: string;
}
