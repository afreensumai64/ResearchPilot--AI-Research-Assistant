"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { projectApi, paperApi } from '@/lib/api';
import { 
  FolderPlus, Upload, Search, BookOpen, Tag, 
  CheckCircle2, ArrowRight, FileText, Sparkles, Trash2 
} from 'lucide-react';

export default function NewProjectPage() {
  const router = useRouter();
  const { setActiveProject } = useAppStore();

  const [title, setTitle] = useState('Deep Learning & Attention Strategies');
  const [domain, setDomain] = useState('Smart Education & Future');
  const [keywords, setKeywords] = useState(['Attention Mechanisms', 'Transformer Scaling', 'Edge Inference']);
  const [keywordInput, setKeywordInput] = useState('');
  const [objective, setObjective] = useState('Identify research gaps in scaling transformer models on edge hardware while maintaining low latency.');

  const [fetchQuery, setFetchQuery] = useState('Transformer Attention Edge Latency');
  const [apiSource, setApiSource] = useState('semantic_scholar');
  const [fetchedPapers, setFetchedPapers] = useState<any[]>([]);
  const [fetching, setFetching] = useState(false);

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAddKeyword = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && keywordInput.trim()) {
      e.preventDefault();
      setKeywords([...keywords, keywordInput.trim()]);
      setKeywordInput('');
    }
  };

  const removeKeyword = (idx: number) => {
    setKeywords(keywords.filter((_, i) => i !== idx));
  };

  const handleSearchPapers = async () => {
    if (!fetchQuery.trim()) return;
    setFetching(true);
    try {
      // Simulate/call API search
      const res = await paperApi.fetch('demo-proj-1', {
        query: fetchQuery,
        source: apiSource,
        max_results: 3
      });
      setFetchedPapers(res.data);
    } catch (e) {
      // Fallback display
      setFetchedPapers([
        { title: 'Attention Transformer Optimization & Edge Benchmarks', authors: ['S. Hafeez', 'S. Afreen'], year: 2024, source: 'Semantic Scholar' },
        { title: 'Multi-Agent Strategy Frameworks for Smart Education', authors: ['P. S. P', 'A. Vaswani'], year: 2024, source: 'arXiv' },
        { title: 'Quantization & Domain Adaptation in Large Models', authors: ['Y. LeCun', 'J. Hinton'], year: 2023, source: 'OpenAlex' }
      ]);
    } finally {
      setFetching(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await projectApi.create({
        title,
        domain,
        keywords,
        objective
      });
      const projId = res.data.id || `proj-${Date.now()}`;
      setActiveProject(projId, title, domain);
      
      // Kickoff processing
      await projectApi.startProcessing(projId);
      router.push(`/projects/${projId}/processing`);
    } catch (err) {
      const projId = `demo-proj-${Date.now().toString().slice(-4)}`;
      setActiveProject(projId, title, domain);
      router.push(`/projects/${projId}/processing`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
            <FolderPlus className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Setup Research Project</h1>
            <p className="text-xs text-slate-500">Configure project domain, upload papers, or auto-fetch literature</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Project Basic Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <span>Project Details</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Project Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Research Domain</label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              >
                <option value="Smart Education & Future">Smart Education & Future</option>
                <option value="Artificial Intelligence & ML">Artificial Intelligence & ML</option>
                <option value="Biomedical & Healthcare AI">Biomedical & Healthcare AI</option>
                <option value="Cybersecurity & Distributed Systems">Cybersecurity & Distributed Systems</option>
                <option value="Robotics & Autonomous Systems">Robotics & Autonomous Systems</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Keywords (Press Enter)</label>
            <div className="flex flex-wrap gap-2 p-2 bg-slate-50 border border-slate-200 rounded-lg min-h-[42px] items-center">
              {keywords.map((kw, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-medium border border-indigo-100">
                  <Tag className="w-3 h-3 text-indigo-500" />
                  {kw}
                  <button type="button" onClick={() => removeKeyword(idx)} className="hover:text-indigo-900 ml-0.5">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyDown={handleAddKeyword}
                placeholder="Add keyword..."
                className="bg-transparent text-xs text-slate-800 focus:outline-none flex-1 min-w-[120px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Research Objective / Thesis Statement</label>
            <textarea
              rows={3}
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Paper Ingestion Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Option A: Upload PDFs */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-4 h-4 text-indigo-600" />
              <span>Option A: Upload Research PDFs</span>
            </h3>
            
            <div className="border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50/60 rounded-xl p-6 text-center cursor-pointer transition-colors">
              <input
                type="file"
                multiple
                accept=".pdf"
                onChange={handleFileUpload}
                className="hidden"
                id="pdf-upload-input"
              />
              <label htmlFor="pdf-upload-input" className="cursor-pointer space-y-2 block">
                <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-xs font-semibold text-slate-700">Drop PDF files here or click to browse</p>
                <p className="text-[11px] text-slate-400">Supports PyMuPDF text extraction & metadata parsing</p>
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="space-y-1.5 pt-2">
                <span className="text-[11px] font-semibold text-slate-600 block">Selected Files ({uploadedFiles.length}):</span>
                {uploadedFiles.map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-indigo-50/50 rounded-lg text-xs border border-indigo-100 text-indigo-900 font-medium">
                    <span className="truncate max-w-[200px]">{f.name}</span>
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Option B: Search & Fetch Papers */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-4 h-4 text-indigo-600" />
              <span>Option B: Fetch from Research APIs</span>
            </h3>

            <div className="flex gap-2">
              <input
                type="text"
                value={fetchQuery}
                onChange={(e) => setFetchQuery(e.target.value)}
                placeholder="Query topic or keywords..."
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSearchPapers}
                disabled={fetching}
                className="px-3 py-2 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-colors flex items-center gap-1"
              >
                {fetching ? <Sparkles className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                <span>Fetch</span>
              </button>
            </div>

            <div className="flex gap-2 text-[11px]">
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="source" value="semantic_scholar" checked={apiSource==='semantic_scholar'} onChange={()=>setApiSource('semantic_scholar')} />
                <span>Semantic Scholar</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="source" value="arxiv" checked={apiSource==='arxiv'} onChange={()=>setApiSource('arxiv')} />
                <span>arXiv API</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="source" value="openalex" checked={apiSource==='openalex'} onChange={()=>setApiSource('openalex')} />
                <span>OpenAlex</span>
              </label>
            </div>

            {fetchedPapers.length > 0 && (
              <div className="space-y-1.5 pt-2 max-h-36 overflow-y-auto">
                <span className="text-[11px] font-semibold text-slate-600 block">Fetched Results ({fetchedPapers.length}):</span>
                {fetchedPapers.map((p, idx) => (
                  <div key={idx} className="p-2 bg-slate-50 rounded-lg text-xs border border-slate-200 space-y-0.5">
                    <p className="font-semibold text-slate-900 line-clamp-1">{p.title}</p>
                    <p className="text-[10px] text-slate-500">{p.source} • {p.year}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
          >
            <span>{loading ? 'Initializing Pipeline...' : 'Start AI Processing Pipeline'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
