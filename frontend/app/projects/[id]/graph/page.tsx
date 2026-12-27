"use client";

import React, { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import ReactFlow, { 
  Background, Controls, MiniMap, useNodesState, useEdgesState, 
  MarkerType, Node, Edge 
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useAppStore } from '@/lib/store';
import { Network, Sparkles, Filter, Layers, Info } from 'lucide-react';

const initialNodes: Node[] = [
  {
    id: 'paper_1',
    position: { x: 250, y: 100 },
    data: { label: '📄 Paper: Attention Transformer Optimization (2024)', type: 'paper' },
    style: { background: '#ffffff', border: '2px solid #4f46e5', borderRadius: '12px', padding: '12px', color: '#0f172a', fontWeight: 'bold', fontSize: '12px', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.1)' }
  },
  {
    id: 'concept_1',
    position: { x: 100, y: 260 },
    data: { label: '💡 Concept: Representation Learning Space', type: 'concept' },
    style: { background: '#f5f3ff', border: '2px solid #7c3aed', borderRadius: '12px', padding: '12px', color: '#5b21b6', fontWeight: 'bold', fontSize: '12px' }
  },
  {
    id: 'concept_2',
    position: { x: 420, y: 260 },
    data: { label: '⚙️ Method: Spatial Multi-Head Attention', type: 'method' },
    style: { background: '#eff6ff', border: '2px solid #2563eb', borderRadius: '12px', padding: '12px', color: '#1e40af', fontWeight: 'bold', fontSize: '12px' }
  },
  {
    id: 'paper_2',
    position: { x: 600, y: 100 },
    data: { label: '📄 Paper: Multi-Agent Strategy Frameworks (2024)', type: 'paper' },
    style: { background: '#ffffff', border: '2px solid #4f46e5', borderRadius: '12px', padding: '12px', color: '#0f172a', fontWeight: 'bold', fontSize: '12px', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.1)' }
  },
  {
    id: 'dataset_1',
    position: { x: 300, y: 400 },
    data: { label: '📊 Dataset: Edge Hardware Benchmark Corpus', type: 'dataset' },
    style: { background: '#ecfdf5', border: '2px solid #059669', borderRadius: '12px', padding: '12px', color: '#065f46', fontWeight: 'bold', fontSize: '12px' }
  },
  {
    id: 'author_1',
    position: { x: 100, y: 50 },
    data: { label: '👤 Author: Dr. Samah Hafeez', type: 'author' },
    style: { background: '#fff7ed', border: '2px solid #ea580c', borderRadius: '12px', padding: '12px', color: '#9a3412', fontWeight: 'bold', fontSize: '12px' }
  }
];

const initialEdges: Edge[] = [
  { id: 'e1-1', source: 'author_1', target: 'paper_1', label: 'authored_by', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e1-2', source: 'paper_1', target: 'concept_1', label: 'uses', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e1-3', source: 'paper_1', target: 'concept_2', label: 'applies_to', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2-1', source: 'paper_2', target: 'concept_2', label: 'extends', markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2-2', source: 'concept_2', target: 'dataset_1', label: 'evaluates_on', markerEnd: { type: MarkerType.ArrowClosed } }
];

export default function KnowledgeGraphPage() {
  const params = useParams();
  const projectId = (params?.id as string) || 'demo-proj-1';
  const { setMentorMode, addMessage } = useAppStore();

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setMentorMode('teach');
    addMessage({
      id: `graph-node-${Date.now()}`,
      role: 'assistant',
      mode: 'teach',
      content: `### 🕸 Graph Connection Analysis: ${node.data.label}\n\n**Node Type**: ${node.data.type.toUpperCase()}\n\n**Graph Context**: This entity forms a central hub in your project's knowledge topology, connecting research methodologies to empirical benchmarks.`,
      citations: [
        {
          paper_id: 'p1',
          paper_title: 'Attention Transformer Optimization & Edge Benchmarks (2024)',
          page_number: 1,
          snippet: `Node relationship evidence for ${node.data.label}`
        }
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  }, [setMentorMode, addMessage]);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Network className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Interactive Knowledge Graph</h1>
            <p className="text-xs text-slate-500">React Flow visualization mapping papers, concepts, methods, datasets, and authors</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-100">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Click any node to inspect connections with AI Mentor</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm items-center">
        <span className="font-bold text-slate-700">Node Types:</span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 font-medium">
          📄 Papers
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-violet-50 text-violet-700 border border-violet-200 font-medium">
          💡 Concepts
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
          ⚙️ Methods
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
          📊 Datasets
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-orange-50 text-orange-700 border border-orange-200 font-medium">
          👤 Authors
        </span>
      </div>

      {/* React Flow Canvas Container */}
      <div className="h-[600px] w-full bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          fitView
        >
          <Background color="#cbd5e1" gap={16} size={1} />
          <Controls />
          <MiniMap nodeColor={() => '#6366f1'} maskColor="rgba(241, 245, 249, 0.7)" />
        </ReactFlow>
      </div>
    </div>
  );
}
