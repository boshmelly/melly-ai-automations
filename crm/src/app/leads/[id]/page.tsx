import { query } from '@/lib/db';
import { Lead } from '@/types';
import { notFound } from 'next/navigation';
import { MapPin, Mail, Phone, Globe, Star, Clock, Tag, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function LeadDetailPage({ params }: { params: { id: string } }) {
  const leads = query<Lead[]>(`SELECT * FROM leads WHERE id = '${params.id}'`);
  const lead = leads[0];

  if (!lead) {
    notFound();
  }

  const services = JSON.parse(lead.services || '[]');

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{lead.business_name}</h1>
          <div className="flex items-center gap-4 text-gray-600">
            <span className="flex items-center gap-1">
              <MapPin size={16} />
              {lead.city}, {lead.postcode}
            </span>
            <span className={cn(
              "px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase",
              lead.tier === 'hot' ? "bg-red-100 text-red-800" :
              lead.tier === 'warm' ? "bg-yellow-100 text-yellow-800" :
              "bg-blue-100 text-blue-800"
            )}>
              {lead.tier}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Log Outreach
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Update Status
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Quick Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Mail size={20} /></div>
              <div>
                <div className="text-xs text-gray-500 uppercase font-semibold">Email</div>
                <div className="font-medium text-gray-900">{lead.email || 'N/A'}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Phone size={20} /></div>
              <div>
                <div className="text-xs text-gray-500 uppercase font-semibold">Phone</div>
                <div className="font-medium text-gray-900">{lead.phone || 'N/A'}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Globe size={20} /></div>
              <div>
                <div className="text-xs text-gray-500 uppercase font-semibold">Website Status</div>
                <div className="font-medium text-gray-900 capitalize">{lead.website_status}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Star size={20} /></div>
              <div>
                <div className="text-xs text-gray-500 uppercase font-semibold">Google Rating</div>
                <div className="font-medium text-gray-900">{lead.gbp_rating} ({lead.google_reviews} reviews)</div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <FileText size={18} className="text-gray-400" />
              <h2 className="font-semibold text-gray-900">Notes & Observations</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 whitespace-pre-wrap">{lead.notes || 'No notes added yet.'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Status Tracker */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-gray-400" />
              Pipeline Status
            </h2>
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 font-bold text-center">
                {lead.status}
              </div>
              <div className="text-xs text-gray-500 text-center">
                Lead created on {new Date(lead.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Tag size={18} className="text-gray-400" />
              Services Offered
            </h2>
            <div className="flex flex-wrap gap-2">
              {services.length > 0 ? services.map((service: string, i: number) => (
                <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                  {service}
                </span>
              )) : (
                <span className="text-gray-500 text-sm italic">No services listed</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
