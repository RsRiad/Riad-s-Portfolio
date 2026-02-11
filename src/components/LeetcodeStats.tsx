import React, { useEffect, useState } from 'react';
import { Code2, Activity, Loader2 } from 'lucide-react';

interface LeetCodeData {
  status: string;
  message: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
  contributionPoints: number;
  reputation: number;
}

export const LeetcodeStats: React.FC = () => {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('https://leetcode-stats-api.herokuapp.com/Md_Riad');
        const jsonData = await response.json();
        
        if (jsonData.status === 'success') {
          setData(jsonData);
        } else {
          setError(true);
        }
    } catch {
      setError(true);
    } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[140px] text-accent-primary">
        <Loader2 className="animate-spin" size={24} />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[140px] text-muted text-xs font-mono space-y-2">
        <Activity size={24} className="opacity-50" />
        <span>System Offline</span>
      </div>
    );
  }

  return (
    <div className="group relative bg-card/50 hover:bg-card/80 transition-all rounded-xl border border-border/50 hover:border-accent-primary/20 p-4 h-full">
      <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-primary"></span>
        </span>
        <span className="text-[10px] font-mono text-accent-primary">LIVE</span>
      </div>

      <div className="flex flex-col h-full justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#FFA116]/10 text-[#FFA116]">
            <Code2 size={20} />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-heading leading-none">
              {data.totalSolved}
            </div>
            <div className="text-[10px] text-muted uppercase tracking-wider font-mono mt-1">
              Problems Solved
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center bg-main/50 rounded-lg p-2 border border-border/50">
            <span className="text-[10px] text-[#00b8a3] font-mono mb-1">Easy</span>
            <span className="text-sm font-bold text-heading font-mono">{data.easySolved}</span>
          </div>
          <div className="flex flex-col items-center bg-main/50 rounded-lg p-2 border border-border/50">
            <span className="text-[10px] text-[#ffc01e] font-mono mb-1">Med</span>
            <span className="text-sm font-bold text-heading font-mono">{data.mediumSolved}</span>
          </div>
          <div className="flex flex-col items-center bg-main/50 rounded-lg p-2 border border-border/50">
            <span className="text-[10px] text-[#ef4743] font-mono mb-1">Hard</span>
            <span className="text-sm font-bold text-heading font-mono">{data.hardSolved}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
