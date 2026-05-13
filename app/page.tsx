"use client";
import useSWR from 'swr';
import { RankingRow } from '@/components/dashboard/RankingRow';
import { motion } from 'framer-motion';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function Dashboard() {
  const { data, error, isLoading } = useSWR('/api/gsheets', fetcher, { 
    refreshInterval: 30000,
    revalidateOnFocus: true 
  });

  const maxValue = data ? Math.max(...data.map((d: any) => d.value), 1) : 1;

  return (
    <div className="min-h-screen bg-[#fcfcfd] p-4 md:p-12">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl shadow-slate-200/60 rounded-[2rem] overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="p-8 md:p-10 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Mutation Pendency</h1>
            <p className="text-slate-400 text-xs md:text-sm font-medium mt-1">Real-time status of applications {'>'} 30 days</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-2xl">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
            <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Live Sync Active</span>
          </div>
        </div>

        {/* Legend */}
        <div className="px-10 py-4 bg-slate-50/30 flex flex-wrap gap-6 text-[10px] font-bold uppercase text-slate-500 border-b border-slate-50">
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full"/> Critical ({'>'}500)</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-orange-500 rounded-full"/> High (300-500)</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-yellow-500 rounded-full"/> Moderate (150-299)</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"/> Low ({'<'}150)</div>
        </div>

        {/* List Content */}
        <div className="min-h-[400px]">
          {isLoading ? (
            <div className="p-20 text-center animate-pulse text-slate-300 font-medium italic text-sm">Synchronizing with Google Database...</div>
          ) : error ? (
            <div className="p-20 text-center text-red-400 font-bold">Error connecting to data stream.</div>
          ) : (
            <div className="flex flex-col">
              {data?.map((row: any) => (
                <RankingRow key={row.rank} data={row} maxValue={maxValue} />
              ))}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="p-6 bg-slate-50 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Auto-refreshes every 30 seconds • Powered by Google Sheets API</p>
        </div>
      </div>
    </div>
  );
}