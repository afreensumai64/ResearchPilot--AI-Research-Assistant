"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { projectApi } from '@/lib/api';
import { Sparkles, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

export default function ProcessingPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = (params?.id as string) || 'demo-proj-1';

  const [status, setStatus] = useState<any>({
    step: 1,
    total_steps: 5,
    step_name: 'Reading Papers & Chunks',
    progress: 20,
    status: 'processing'
  });

  const steps = [
    { num: 1, label: 'Reading & Chunking Papers', desc: 'PyMuPDF text extraction & sentence windowing' },
    { num: 2, label: 'Extracting Concepts & Methods', desc: 'LLM taxonomy & entity relation identification' },
    { num: 3, label: 'Building Vector Embeddings', desc: 'Local Sentence-Transformers & ChromaDB vector store' },
    { num: 4, label: 'Detecting Gaps & Potential Score', desc: 'Weighted algorithm computation (Novelty 35%, Evidence 20%)' },
    { num: 5, label: 'Knowledge Graph Complete', desc: 'Ready for interactive concept mapping & AI Mentor' },
  ];

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await projectApi.getStatus(projectId);
        setStatus(res.data);
        if (res.data.progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            router.push(`/projects/${projectId}/concepts`);
          }, 1200);
        }
      } catch (err) {
        // Fallback simulation
        setStatus((prev: any) => {
          const nextProg = Math.min(prev.progress + 25, 100);
          const nextStep = Math.min(Math.floor(nextProg / 20), 5);
          if (nextProg >= 100) {
            clearInterval(interval);
            setTimeout(() => router.push(`/projects/${projectId}/concepts`), 1200);
          }
          return {
            ...prev,
            progress: nextProg,
            step: nextStep,
            step_name: steps[Math.max(0, nextStep - 1)].label
          };
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [projectId, router]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto shadow-sm">
            <Sparkles className="w-7 h-7 animate-spin" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Multi-Agent Processing Pipeline</h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Ingesting literature, chunking text, generating Chroma vectors, and analyzing research potential.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Overall Progress</span>
            <span className="text-indigo-600">{status.progress}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-600 to-indigo-700 rounded-full transition-all duration-500"
              style={{ width: `${status.progress}%` }}
            />
          </div>
        </div>

        {/* Stepper List */}
        <div className="space-y-4 pt-2">
          {steps.map((s) => {
            const isCompleted = status.step > s.num || status.progress >= 100;
            const isCurrent = status.step === s.num && status.progress < 100;

            return (
              <div
                key={s.num}
                className={`flex items-start gap-4 p-4 rounded-2xl border transition-all ${
                  isCompleted
                    ? 'bg-emerald-50/40 border-emerald-200 text-slate-900'
                    : isCurrent
                    ? 'bg-indigo-50/70 border-indigo-300 text-slate-900 shadow-sm'
                    : 'bg-slate-50/50 border-slate-200 text-slate-400'
                }`}
              >
                <div className="mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-400">
                      {s.num}
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-xs font-bold ${isCurrent ? 'text-indigo-900' : isCompleted ? 'text-emerald-950' : 'text-slate-500'}`}>
                      {s.label}
                    </h3>
                    {isCurrent && (
                      <span className="text-[10px] font-semibold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                        Active Step
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Manual Redirect Option */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => router.push(`/projects/${projectId}/concepts`)}
            className="text-xs text-indigo-600 font-semibold hover:underline flex items-center gap-1"
          >
            <span>Skip to Concept Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
