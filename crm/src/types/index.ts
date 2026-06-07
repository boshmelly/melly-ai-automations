export type LeadStatus = 'Lead' | 'Contacted' | 'Engaged' | 'Qualified' | 'Outreach Sent' | 'Closed';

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
  services: string;
  location: string;
  personalised_slug: string;
  created_at: string;
  updated_at: string;
}

export interface OutreachLog {
  id: string;
  lead_id: string;
  type: string;
  status: string;
  notes: string;
  created_at: string;
}

export interface LeadNote {
  id: string;
  lead_id: string;
  content: string;
  created_at: string;
}
