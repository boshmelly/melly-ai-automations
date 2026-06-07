'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { FileUp, Check, AlertCircle, FileSpreadsheet } from 'lucide-react';

export default function ImportPage() {
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{ success?: string, error?: string, imported?: number, skipped?: number } | null>(null);

  const processLeads = async (data: any[]) => {
    try {
      const response = await fetch('/api/leads/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const resData = await response.json();

      if (response.ok) {
        setResult({ 
          success: resData.message, 
          imported: resData.imported, 
          skipped: resData.skipped 
        });
      } else {
        setResult({ error: resData.error || 'Failed to import leads' });
      }
    } catch (error) {
      setResult({ error: 'An unexpected error occurred' });
    } finally {
      setImporting(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setResult(null);

    const fileExt = file.name.split('.').pop()?.toLowerCase();

    if (fileExt === 'csv') {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => processLeads(results.data),
        error: (error) => {
          setResult({ error: `Parsing error: ${error.message}` });
          setImporting(false);
        }
      });
    } else if (fileExt === 'xlsx' || fileExt === 'xls') {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);
        processLeads(data);
      };
      reader.readAsBinaryString(file);
    } else {
      setResult({ error: 'Unsupported file format. Please upload .csv or .xlsx' });
      setImporting(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold text-gray-900">Import Leads</h1>
        <p className="text-gray-600">Bulk upload your leads via CSV or Excel spreadsheets.</p>
      </header>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 text-center hover:border-blue-400 transition-colors">
          <div className="flex justify-center gap-4 mb-4 text-gray-400">
            <FileSpreadsheet size={48} />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Drag and drop or click to upload</h3>
          <p className="text-gray-500 mb-6 text-sm max-w-md mx-auto">
            Supported formats: <strong>.csv, .xlsx, .xls</strong>. Headers should match: business_name, contact_name, email, phone, postcode, etc.
          </p>
          
          <label className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium cursor-pointer hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
            <span>Select File</span>
            <input 
              type="file" 
              accept=".csv,.xlsx,.xls" 
              className="hidden" 
              onChange={handleFileUpload}
              disabled={importing}
            />
          </label>
        </div>

        {importing && (
          <div className="mt-8 flex flex-col items-center gap-3 text-blue-600 font-medium">
            <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span>Uploading and processing leads...</span>
          </div>
        )}

        {result?.success && (
          <div className="mt-8 p-6 bg-green-50 border border-green-100 rounded-xl">
            <div className="flex items-center gap-3 text-green-700 font-bold mb-2">
              <Check size={24} />
              {result.success}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-lg border border-green-100">
                <div className="text-xs text-green-600 uppercase font-bold">Imported</div>
                <div className="text-2xl font-black text-green-700">{result.imported}</div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-green-100">
                <div className="text-xs text-orange-600 uppercase font-bold">Skipped (Dupes)</div>
                <div className="text-2xl font-black text-orange-700">{result.skipped}</div>
              </div>
            </div>
          </div>
        )}

        {result?.error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-100 text-red-700 rounded-lg flex items-center gap-3 font-medium">
            <AlertCircle size={20} />
            {result.error}
          </div>
        )}
      </div>
    </div>
  );
}
