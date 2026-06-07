import { query } from '@/lib/db';
import { Lead } from '@/types';
import Link from 'next/link';
import { Users, Send, CheckCircle, Clock } from 'lucide-react';

export default async function Home() {
  const leads = query<Lead[]>('SELECT * FROM leads ORDER BY created_at DESC LIMIT 10');
  const counts = query<{ status: string, count: number }[]>('SELECT status, COUNT(*) as count FROM leads GROUP BY status');

  const totalLeads = counts.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">RevenueDrive CRM</h1>
        <p className="text-gray-600">Lead management for electricians</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Users size={24} />
            </div>
            <span className="text-sm font-medium text-gray-500">Total Leads</span>
          </div>
          <div className="text-2xl font-bold">{totalLeads}</div>
        </div>
        {/* Add more stats here */}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Recent Leads</h2>
          <Link 
            href="/leads" 
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Business Name</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{lead.business_name}</td>
                  <td className="px-6 py-4 text-gray-600">{lead.contact_name}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      href={`/leads/${lead.id}`} 
                      className="text-blue-600 hover:underline text-sm font-medium"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No leads found. Start by importing some.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
