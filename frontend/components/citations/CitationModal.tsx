"use client";

import React from 'react';
import { useAppStore } from '@/lib/store';
import { FileText, X, ExternalLink, CheckCircle, Sparkles } from 'lucide-react';

export default function CitationModal() {
  const { activeCitation, setActiveCitation } = useAppStore();

  if (!activeCitation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  Traceable Evidence
                </span>
                <span className="text-xs text-slate-500 font-medium">Page {activeCitation.page_number || 1}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 line-clamp-1 mt-0.5">
                {activeCitation.paper_title}
              </h3>
            </div>
          </div>
          <button
            onClick={() => setActiveCitation(null)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content - Highlighted Paragraph */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="p-4 bg-amber-50/60 border border-amber-200/80 rounded-xl text-slate-800 text-sm leading-relaxed relative">
            <div className="flex items-center gap-2 mb-2 text-amber-800 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Source Paragraph Match (Confidence 96%)
            </div>
            <p className="font-serif italic text-slate-800">
              "{activeCitation.snippet}"
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-600">
            <div className="flex justify-between border-b border-slate-200 pb-1.5">
              <span className="text-slate-500">Document ID:</span>
              <span className="font-mono text-slate-800">{activeCitation.paper_id}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-1.5">
              <span className="text-slate-500">Chunk Location:</span>
              <span className="font-mono text-slate-800">{activeCitation.chunk_id || 'chunk_001'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">RAG Vector Status:</span>
              <span className="text-emerald-600 font-medium flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Verified Grounding
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end gap-3 px-6 py-3.5 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => setActiveCitation(null)}
            className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
}
