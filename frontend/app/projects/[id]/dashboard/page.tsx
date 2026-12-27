"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { dashboardApi } from '@/lib/api';
import { 
  LayoutDashboard, FileText, GitFork, Target, Download, 
  BarChart2, TrendingUp, Sparkles, ShieldCheck 
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';

export default function DashboardPage() {
  const params = useParams();
  const projectId = (params?.id as string) || 'demo-proj-1';

  const [summary, setSummary] = useState<any>({
    total_papers: 4,
    total_concepts: 8,
    total_gaps: 3,
    overall_potential_score: 83.5,
    publication_year_trend: [
      { year: 2021, count: 1 },
      { year: 2022, count: 2 },
      { year: 2023, count: 4 },
      { year: 2024, count: 6 },
    ],
    topic_distribution: [
      { name: 'Representation Learning', count: 40 },
      { name: 'Attention Mechanisms', count: 30 },
      { name: 'Domain Transfer', count: 18 },
      { name: 'Quantization', count: 12 },
    ]
  });

  const COLORS = ['#4f46e5', '#7c3aed', '#2563eb', '#059669'];

  const handleExportReport = () => {
    window.open(`http://localhost:8000/api/v1/projects/${projectId}/report/export`, '_blank');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Research Dashboard & Executive Reports</h1>
            <p className="text-xs text-slate-500">Publication trends, concept breakdown, and downloadable reports</p>
          </div>
        </div>

        <button
          onClick={handleExportReport}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-all flex items-center gap-2 text-xs"
        >
          <Download className="w-4 h-4" />
          <span>Export Markdown/PDF Report</span>
        </button>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Papers Ingested</span>
            <FileText className="w-4 h-4 text-indigo-600" />
          </div>
          <span className="text-3xl font-extrabold text-slate-900">{summary.total_papers}</span>
          <span className="text-[11px] text-emerald-600 font-medium block">RAG Vectorized in ChromaDB</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Extracted Concepts</span>
            <GitFork className="w-4 h-4 text-violet-600" />
          </div>
          <span className="text-3xl font-extrabold text-slate-900">{summary.total_concepts}</span>
          <span className="text-[11px] text-violet-600 font-medium block">Mapped in Knowledge Graph</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Identified Gaps</span>
            <Target className="w-4 h-4 text-amber-600" />
          </div>
          <span className="text-3xl font-extrabold text-slate-900">{summary.total_gaps}</span>
          <span className="text-[11px] text-amber-600 font-medium block">Verified by Gap Agent</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Research Potential Score</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-3xl font-extrabold text-indigo-600">{summary.overall_potential_score}</span>
          <span className="text-[11px] text-slate-500 font-medium block">High Gap Opportunity</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Publication Year Trend */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span>Publication Year Trend</span>
            </h2>
            <span className="text-[11px] text-slate-400">Literature Volume</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.publication_year_trend}>
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '11px' }} />
                <Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Topic Distribution */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-violet-600" />
              <span>Topic Distribution Breakdown</span>
            </h2>
            <span className="text-[11px] text-slate-400">Concept Weights</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={summary.topic_distribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="count"
                >
                  {summary.topic_distribution.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
