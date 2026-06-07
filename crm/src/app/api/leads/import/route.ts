import { NextRequest, NextResponse } from 'next/server';
import { execute, query } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { generateSlug } from '@/lib/utils';
import { Lead } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const leads = await req.json();

    if (!Array.isArray(leads)) {
      return NextResponse.json({ error: 'Invalid input. Expected an array of leads.' }, { status: 400 });
    }

    let importedCount = 0;
    let skippedCount = 0;

    for (const leadData of leads) {
      const { 
        business_name, contact_name, email, phone, 
        address, city, postcode, website_status,
        services, google_reviews, gbp_rating, notes, tier, status
      } = leadData;

      // Deduplication check
      const existing = query<Lead[]>(`SELECT id FROM leads WHERE email = '${(email || '').replace(/'/g, "''")}' OR (business_name = '${(business_name || '').replace(/'/g, "''")}' AND postcode = '${(postcode || '').replace(/'/g, "''")}')`);
      
      if (existing && existing.length > 0) {
        skippedCount++;
        continue;
      }

      const id = uuidv4();
      const slug = generateSlug(business_name || 'lead');
      
      const sql = `
        INSERT INTO leads (
          id, business_name, contact_name, email, phone, 
          address, city, postcode, status, website_status,
          services, google_reviews, gbp_rating, notes, tier, personalised_slug
        ) VALUES (
          '${id}', 
          '${(business_name || '').replace(/'/g, "''")}', 
          '${(contact_name || '').replace(/'/g, "''")}', 
          '${(email || '').replace(/'/g, "''")}', 
          '${(phone || '').replace(/'/g, "''")}', 
          '${(address || '').replace(/'/g, "''")}', 
          '${(city || '').replace(/'/g, "''")}', 
          '${(postcode || '').replace(/'/g, "''")}', 
          '${(status || 'Lead').replace(/'/g, "''")}', 
          '${(website_status || 'none').replace(/'/g, "''")}', 
          '${(JSON.stringify(services) || '[]').replace(/'/g, "''")}', 
          ${parseInt(google_reviews) || 0}, 
          ${parseFloat(gbp_rating) || 0}, 
          '${(notes || '').replace(/'/g, "''")}', 
          '${(tier || 'cold').replace(/'/g, "''")}', 
          '${slug}'
        )
      `;
      
      execute(sql);
      importedCount++;
    }

    return NextResponse.json({ 
      message: `Successfully imported ${importedCount} leads. Skipped ${skippedCount} duplicates.`,
      imported: importedCount,
      skipped: skippedCount
    });
  } catch (error) {
    console.error('Import error:', error);
    return NextResponse.json({ error: 'Failed to import leads.' }, { status: 500 });
  }
}
