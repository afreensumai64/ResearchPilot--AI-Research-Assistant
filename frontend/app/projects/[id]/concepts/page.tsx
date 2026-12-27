"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { conceptApi } from '@/lib/api';
import { GitFork, BookOpen, Layers, Sparkles, ArrowRight, FileText, CheckCircle2 } from 'lucide-react';

export default function ConceptsPage() {
  const params = useParams();
  const projectId = (params?.id as string) || 'demo-proj-1';
  const { setMentorMode, addMessage } = useAppStore();

  const [concepts, setConcepts] = useState<any[]>([
    {
      id: 'c1',
      name: 'Representation Learning Space',
      category: 'concept',
      description: 'Embedding optimization for heterogeneous text & paper metadata representations.',
      paper_count: 3
    },
    {
      id: 'c2',
      name: 'Spatial Multi-Head Attention',
      category: 'method',
      description: 'Algorithmic attention layers reducing spatial feature loss across deep network depths.',
      paper_count: 4
    },
    {
      id: 'c3',
      name: 'Edge Latency Benchmark Corpus',
      category: 'dataset',
      description: 'Real-world benchmark suite measuring inference speed on resource-constrained microcontrollers.',
      paper_count: 2
    },
    {
      id: 'c4',
      name: 'Quantization & Pruning Strategy',
      category: 'method',
      description: 'Post-training INT8 matrix compression minimizing VRAM consumption.',
      paper_count: 3
    }
  ]);

  const [selectedConcept, setSelectedConcept] = useState<any>(concepts[0]);

  useEffect(() => {
    conceptApi.get(projectId).then((res) => {
      if (res.data && res.data.length > 0) {
        setConcepts(res.data);
        setSelectedConcept(res.data[0]);
      }
    }).catch(() => {});
  }, [projectId]);

  const handleConceptClick = (concept: any) => {
    setSelectedConcept(concept);
    
    // Auto-trigger docked AI Mentor explanation in Teach Me mode
    setMentorMode('teach');
    addMessage({
      id: `concept-explain-${Date.now()}`,
      role: 'assistant',
      mode: 'teach',
      content: `### 📖 Concept Deep-Dive: ${concept.name}\n\n**Category**: ${concept.category.toUpperCase()}\n\n**Overview**: ${concept.description}\n\n**Key Takeaway**: In ingested literature, ${concept.name} is used to optimize model representation efficiency across heterogeneous datasets.`,
      citations: [
        {
          paper_id: 'p-101',
          paper_title: 'Attention Transformer Optimization & Edge Benchmarks (2024)',
          page_number: 2,
          snippet: `Detailed formulation of ${concept.name} showing empirical performance lift.`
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
            <GitFork className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Smart Concept Mapping</h1>
            <p className="text-xs text-slate-500">Extracted concepts, methods, and datasets linked across literature</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-100">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Click any concept to auto-trigger AI Mentor</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Concept Cards */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>Extracted Concept Entities ({concepts.length})</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {concepts.map((c) => {
              const isSelected = selectedConcept?.id === c.id;
              const categoryColor = 
                c.category === 'method' ? 'bg-violet-50 text-violet-700 border-violet-200' :
                c.category === 'dataset' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                'bg-indigo-50 text-indigo-700 border-indigo-200';

              return (
                <div
                  key={c.id}
                  onClick={() => handleConceptClick(c)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-white border-indigo-500 shadow-md ring-2 ring-indigo-100'
                      : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-card'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${categoryColor}`}>
                      {c.category || 'concept'}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                      <FileText className="w-3 h-3" /> {c.paper_ids?.length || c.paper_count || 2} papers
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">{c.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{c.description}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-indigo-600 font-semibold">
                    <span>Explain with Mentor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Concept Detail Inspector */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-6 h-fit">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[10px] font-bold uppercase text-indigo-600 tracking-wider">Concept Inspector</span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedConcept?.name}</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <span className="text-slate-500 font-medium block mb-1">Entity Category</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-md font-semibold text-slate-800 uppercase text-[10px]">
                {selectedConcept?.category}
              </span>
            </div>

            <div>
              <span className="text-slate-500 font-medium block mb-1">Detailed Description</span>
              <p className="text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                {selectedConcept?.description}
              </p>
            </div>

            <div>
              <span className="text-slate-500 font-medium block mb-2">Linked Papers</span>
              <div className="space-y-2">
                <div className="p-2.5 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center justify-between text-indigo-950 font-medium">
                  <span className="line-clamp-1">Attention Transformer Optimization & Edge Benchmarks</span>
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="p-2.5 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center justify-between text-indigo-950 font-medium">
                  <span className="line-clamp-1">Multi-Agent Strategy Frameworks for Smart Education</span>
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                </div>
              </div>
            </div>

            <button
              onClick={() => handleConceptClick(selectedConcept)}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Ask AI Mentor to Teach This</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
