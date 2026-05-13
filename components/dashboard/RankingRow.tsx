"use client";
import { motion } from "framer-motion";

const getSeverityColor = (val: number) => {
  if (val > 500) return "bg-red-500";
  if (val >= 300) return "bg-orange-500";
  if (val >= 150) return "bg-yellow-500";
  return "bg-green-500";
};

export const RankingRow = ({ data, maxValue }: { data: any, maxValue: number }) => {
  const percentage = Math.min((data.value / maxValue) * 100, 100);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-4 p-4 border-b border-slate-50 hover:bg-slate-50/80 transition-all"
    >
      <div className="w-8 text-slate-300 font-bold text-xs italic">#{data.rank}</div>
      <div className="flex-1">
        <div className="font-bold text-slate-800 text-sm md:text-base">{data.region}</div>
        <div className="text-[10px] text-slate-400 uppercase font-medium">{data.location}</div>
      </div>
      <div className="hidden sm:block w-32">
        <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded uppercase">
          {data.officerType}
        </span>
      </div>
      <div className="flex-grow max-w-[200px] md:max-w-md bg-slate-100 h-2 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`h-full ${getSeverityColor(data.value)} shadow-sm`}
        />
      </div>
      <div className="w-16 text-right font-mono font-bold text-slate-700">{data.value}</div>
    </motion.div>
  );
};