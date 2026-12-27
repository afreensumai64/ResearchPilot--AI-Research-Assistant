"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Compass, ArrowRight, Sparkles, Network, Target, 
  Map, FileText, CheckCircle2, ShieldCheck, Zap 
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-50 via-indigo-50/20 to-white flex flex-col justify-center items-center px-6 py-12">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        
        {/* Domain Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-700 shadow-sm animate-pulse-subtle">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Team Task Terminators • Smart Education & Future</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          AI-Powered <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 bg-clip-text text-transparent">Research Strategy</span> Platform
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Ingest papers, extract concept maps, build interactive knowledge graphs, detect research gaps, generate personalized roadmaps, and chat with a multi-mode AI Mentor.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/projects/new"
            className="px-8 py-4 rounded-xl text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all flex items-center gap-2"
          >
            <span>Start New Research Project</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/projects/demo-proj-1/dashboard"
            className="px-8 py-4 rounded-xl text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-sm hover:border-slate-300 transition-all"
          >
            Explore Demo Project
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-12">
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card hover:border-indigo-200 transition-all">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">Knowledge Graph</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Interactive React Flow map linking papers, concepts, methods, datasets, and authors visually.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card hover:border-indigo-200 transition-all">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">Gap Potential Score</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Weighted algorithm scoring Novelty (35%), Evidence (20%), and Gap Frequency (15%).
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card hover:border-indigo-200 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">Click-to-Evidence</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every AI assertion links directly to highlighted source PDF paragraphs and pages.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
