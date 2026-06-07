'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import { FileUp, Check, AlertCircle } from 'lucide-react';

export default function ImportPage() {
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{ success?: string, error?: string } | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setResult(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const response = await fetch('/api/leads/import', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(results.data),
          });

          const data = await response.json();

          if (response.ok) {
            setResult({ success: data.message });
          } else {
            setResult({ error: data.error || 'Failed to import leads' });
          }
        } catch (error) {
          setResult({ error: 'An unexpected error occurred' });
        } finally {
          setImporting(false);
        }
      },
      error: (error) => {
        setResult({ error: `Parsing error: ${error.message}` });
        setImporting(false);
      }
    });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Import Leads</h1>
        <p className="text-gray-600">Upload a CSV file to import leads into the CRM</p>
      </header>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 text-center">
          <FileUp className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-semibold mb-2">Upload CSV</h3>
          <p className="text-gray-500 mb-6 text-sm">
            Make sure your CSV has headers matching lead fields (business_name, contact_name, email, etc.)
          </p>
          
          <label className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium cursor-pointer hover:bg-blue-700 transition-colors">
            <span>Select File</span>
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              onChange={handleFileUpload}
              disabled={importing}
            />
          </label>
        </div>

        {importing && (
          <div className="mt-8 flex items-center justify-center gap-3 text-blue-600 font-medium">
            <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            Importing leads...
          </div>
        )}

        {result?.success && (
          <div className="mt-8 p-4 bg-green-50 border border-green-100 text-green-700 rounded-lg flex items-center gap-3">
            <Check size={20} />
            {result.success}
          </div>
        )}

        {result?.error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-100 text-red-700 rounded-lg flex items-center gap-3">
            <AlertCircle size={20} />
            {result.error}
          </div>
        )}
      </div>
    </div>
  );
}
