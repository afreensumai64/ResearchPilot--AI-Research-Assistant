"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Target, Sparkles, AlertTriangle, Lightbulb, Puzzle, ShieldCheck, CheckCircle2, ArrowRight, HelpCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function GapsPage() {
  const params = useParams();
  const projectId = (params?.id as string) || 'demo-proj-1';
  const { setMentorMode, addMessage } = useAppStore();

  const [scores, setScores] = useState<any>({
    novelty: 84.0,
    evidence_strength: 79.0,
    gap_frequency: 88.0,
    research_trend: 82.0,
    impact: 85.0,
    feasibility: 90.0,
    total: 83.5
  });

  const [gaps, setGaps] = useState<any[]>([
    {
      id: 'g1',
      type: 'limitation',
      title: 'High Latency on Edge Microcontrollers',
      description: '3 out of 4 surveyed papers exhibit severe frame rate degradation (>200ms) when running attention layers on ARM embedded targets.',
      confidence_score: 0.92,
      recommendation: 'Apply post-training INT8 quantization to compress matrix multiplications.'
    },
    {
      id: 'g2',
      type: 'missing_combination',
      title: 'Untested Cross-Domain Dataset Generalization',
      description: 'Existing spatial attention mechanisms evaluate exclusively on clean synthetic benchmarks without real-world noisy sensor transfers.',
      confidence_score: 0.88,
      recommendation: 'Evaluate model backbones on real-world industrial sensor benchmarks.'
    },
    {
      id: 'g3',
      type: 'emerging_topic',
      title: 'Post-Training Quantization with Multi-Agent RAG',
      description: 'Combining 8-bit model compression with dynamic vector evidence retrieval represents an unexplored high-impact direction.',
      confidence_score: 0.95,
      recommendation: 'Develop hybrid architecture with local embeddings and ChromaDB vector search.'
    }
  ]);

  const scoreGaugeData = [
    { name: 'Potential Achieved', value: scores.total },
    { name: 'Gap Margin', value: 100 - scores.total },
  ];

  const scoreWeights = [
    { label: 'Novelty', weight: '35%', score: scores.novelty, color: 'bg-indigo-600', desc: 'Uniqueness compared to existing literature' },
    { label: 'Evidence Strength', weight: '20%', score: scores.evidence_strength, color: 'bg-violet-600', desc: 'Empirical backing across ingested paper chunks' },
    { label: 'Gap Frequency', weight: '15%', score: scores.gap_frequency, color: 'bg-blue-600', desc: 'Recurrence of reported limitations' },
    { label: 'Research Trend', weight: '10%', score: scores.research_trend, color: 'bg-emerald-600', desc: 'Alignment with 2024 publication trajectories' },
    { label: 'Impact', weight: '10%', score: scores.impact, color: 'bg-amber-600', desc: 'Expected academic & technical contribution' },
    { label: 'Feasibility', weight: '10%', score: scores.feasibility, color: 'bg-rose-600', desc: 'Implementation viability within project scope' },
  ];

  const handleExplainGapInMentor = (gap: any) => {
    setMentorMode('gap');
    addMessage({
      id: `explain-gap-${Date.now()}`,
      role: 'assistant',
      mode: 'gap',
      content: `### 🎯 Research Gap Deep-Dive: ${gap.title}\n\n**Gap Type**: ${gap.type.replace('_', ' ').toUpperCase()}\n\n**Detailed Finding**: ${gap.description}\n\n**Recommended Strategy**: ${gap.recommendation}\n\n**Empirical Confidence**: ${(gap.confidence_score * 100).toFixed(0)}%`,
      citations: [
        {
          paper_id: 'p1',
          paper_title: 'Attention Transformer Optimization & Edge Benchmarks (2024)',
          page_number: 4,
          snippet: `Evidence supporting ${gap.title}: ${gap.description}`
        }
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Research Gap Dashboard</h1>
            <p className="text-xs text-slate-500">Automated gap detection, missing combinations & Research Potential Score</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Gap Agent Verification Active</span>
        </div>
      </div>

      {/* Top Grid: Potential Score Gauge & Weights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Score Gauge Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card flex flex-col items-center justify-center text-center space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <span>Research Potential Score</span>
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
          </div>
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={scoreGaugeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  startAngle={180}
                  endAngle={0}
                  dataKey="value"
                >
                  <Cell fill="#4f46e5" />
                  <Cell fill="#e2e8f0" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pt-8">
              <span className="text-4xl font-extrabold text-slate-900">{scores.total}</span>
              <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">High Gap Opportunity</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed max-w-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
            Calculated via weighted formula: Novelty (35%), Evidence (20%), Gap Frequency (15%), Trend (10%), Impact (10%), Feasibility (10%).
          </p>
        </div>

        {/* Score Breakdown Bars */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center justify-between">
            <span>Weighted Component Score Breakdown</span>
            <span className="text-xs font-normal text-slate-500">6-Factor Weighted System</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {scoreWeights.map((w) => (
              <div key={w.label} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 hover:border-indigo-200 transition-colors">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-800">{w.label} <span className="text-[10px] text-indigo-600 font-bold">({w.weight})</span></span>
                  <span className="text-indigo-600 font-bold">{w.score}/100</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className={`h-full ${w.color} rounded-full`} style={{ width: `${w.score}%` }} />
                </div>
                <p className="text-[10px] text-slate-500">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Identified Research Gaps List */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>Detected Research Gaps & Opportunities ({gaps.length})</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gaps.map((g) => {
            const isLimitation = g.type === 'limitation';
            const isMissing = g.type === 'missing_combination';
            const Icon = isLimitation ? AlertTriangle : isMissing ? Puzzle : Lightbulb;
            const badgeColor = isLimitation ? 'bg-amber-50 text-amber-800 border-amber-200' : isMissing ? 'bg-indigo-50 text-indigo-800 border-indigo-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200';

            return (
              <div key={g.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4 hover:border-indigo-300 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badgeColor} flex items-center gap-1`}>
                      <Icon className="w-3 h-3" />
                      {g.type.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">Confidence {(g.confidence_score * 100).toFixed(0)}%</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{g.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{g.description}</p>
                  
                  <div className="p-2.5 bg-indigo-50/50 rounded-lg text-[11px] text-indigo-900 font-medium border border-indigo-100">
                    <span className="font-bold text-indigo-700 block text-[10px] uppercase">Recommended Action:</span>
                    {g.recommendation}
                  </div>
                </div>

                <button
                  onClick={() => handleExplainGapInMentor(g)}
                  className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-indigo-200"
                >
                  <span>Explore in AI Mentor</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
