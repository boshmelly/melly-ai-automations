import { NextRequest, NextResponse } from 'next/server';
import { execute } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { generateSlug } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const leads = await req.json();

    if (!Array.isArray(leads)) {
      return NextResponse.json({ error: 'Invalid input. Expected an array of leads.' }, { status: 400 });
    }

    for (const lead of leads) {
      const id = uuidv4();
      const slug = generateSlug(lead.business_name || 'lead');
      
      const sql = `
        INSERT INTO leads (
          id, business_name, contact_name, email, phone, 
          address, city, postcode, status, services, 
          location, personalised_slug
        ) VALUES (
          '${id}', 
          '${(lead.business_name || '').replace(/'/g, "''")}', 
          '${(lead.contact_name || '').replace(/'/g, "''")}', 
          '${(lead.email || '').replace(/'/g, "''")}', 
          '${(lead.phone || '').replace(/'/g, "''")}', 
          '${(lead.address || '').replace(/'/g, "''")}', 
          '${(lead.city || '').replace(/'/g, "''")}', 
          '${(lead.postcode || '').replace(/'/g, "''")}', 
          '${(lead.status || 'Lead').replace(/'/g, "''")}', 
          '${(lead.services || '').replace(/'/g, "''")}', 
          '${(lead.location || '').replace(/'/g, "''")}', 
          '${slug}'
        )
      `;
      
      execute(sql);
    }

    return NextResponse.json({ message: `Successfully imported ${leads.length} leads.` });
  } catch (error) {
    console.error('Import error:', error);
    return NextResponse.json({ error: 'Failed to import leads.' }, { status: 500 });
  }
}
