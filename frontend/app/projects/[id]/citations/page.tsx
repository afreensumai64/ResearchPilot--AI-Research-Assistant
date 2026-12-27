"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { citationApi } from '@/lib/api';
import { Quote, FileText, Check, Copy, ExternalLink, Sparkles, BookOpen } from 'lucide-react';

export default function CitationsPage() {
  const params = useParams();
  const projectId = (params?.id as string) || 'demo-proj-1';
  const { setActiveCitation } = useAppStore();

  const [style, setStyle] = useState('IEEE');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [citations, setCitations] = useState<any[]>([
    {
      id: 'c1',
      paper_id: 'p1',
      paper_title: 'Attention Transformer Optimization & Edge Benchmarks (2024)',
      style: 'IEEE',
      formatted_text: '[1] S. Hafeez, S. Afreen, and P. S. P, "Attention Transformer Optimization & Edge Benchmarks," IEEE Transactions on AI, vol. 12, pp. 45-56, 2024.',
      snippet: 'Evaluating model performance on edge accelerators reveals a 2.4x latency increase without post-training INT8 quantization.',
      page_number: 4
    },
    {
      id: 'c2',
      paper_id: 'p2',
      paper_title: 'Multi-Agent Strategy Frameworks for Smart Education (2024)',
      style: 'IEEE',
      formatted_text: '[2] P. S. P and A. Vaswani, "Multi-Agent Strategy Frameworks for Smart Education," arXiv preprint arXiv:2401.0921, 2024.',
      snippet: 'LangGraph multi-agent routing classifies user intent across 8 specialized modes with zero-shot accuracy exceeding 94%.',
      page_number: 2
    },
    {
      id: 'c3',
      paper_id: 'p3',
      paper_title: 'Quantization & Domain Adaptation in Large Models (2023)',
      style: 'IEEE',
      formatted_text: '[3] Y. LeCun and J. Hinton, "Quantization & Domain Adaptation in Large Models," Journal of Machine Learning Research, vol. 24, pp. 101-115, 2023.',
      snippet: 'Combining Low-Rank Adaptation with convolutional backbones reduces model parameter footprint by 75%.',
      page_number: 7
    }
  ]);

  const styles = ['IEEE', 'APA', 'MLA', 'Chicago', 'Harvard'];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Quote className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Citation Manager & Click-to-Evidence</h1>
            <p className="text-xs text-slate-500">Formatted references mapped directly to source PDF paragraphs</p>
          </div>
        </div>

        {/* Style Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          {styles.map((st) => (
            <button
              key={st}
              onClick={() => setStyle(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                style === st
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Citation List */}
      <div className="space-y-4">
        {citations.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4 hover:border-indigo-200 transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 font-bold rounded text-[10px] uppercase tracking-wider border border-indigo-100">
                  {style} Style
                </span>
                <span className="text-xs font-semibold text-slate-900 truncate max-w-md">{c.paper_title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveCitation({
                    paper_id: c.paper_id,
                    paper_title: c.paper_title,
                    page_number: c.page_number,
                    snippet: c.snippet
                  })}
                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Click-to-Evidence (p.{c.page_number})</span>
                </button>

                <button
                  onClick={() => handleCopy(c.id, c.formatted_text)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  {copiedId === c.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === c.id ? 'Copied!' : 'Copy Reference'}</span>
                </button>
              </div>
            </div>

            {/* Formatted Reference Text */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs font-mono text-slate-800 leading-relaxed">
              {c.formatted_text}
            </div>

            {/* Clickable Snippet Evidence Box */}
            <div
              onClick={() => setActiveCitation({
                paper_id: c.paper_id,
                paper_title: c.paper_title,
                page_number: c.page_number,
                snippet: c.snippet
              })}
              className="p-3 bg-indigo-50/40 hover:bg-indigo-50 border border-indigo-100 rounded-xl text-xs text-indigo-950 cursor-pointer flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                <span className="italic">"{c.snippet}"</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
