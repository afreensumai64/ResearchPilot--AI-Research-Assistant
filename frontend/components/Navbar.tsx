"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { 
  Compass, LayoutDashboard, GitFork, Network, Target, 
  Columns, Quote, Map, Plus, Bot, ChevronRight 
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { activeProjectId, activeProjectTitle, isMentorOpen, toggleMentor } = useAppStore();

  const isAuthPage = pathname.includes('/auth') || pathname === '/';
  if (isAuthPage) {
    return (
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-lg tracking-tight">ResearchPilot</span>
              <span className="ml-2 px-2 py-0.5 text-[10px] font-semibold bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100">
                AI Platform
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Log In
            </Link>
            <Link href="/projects/new" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-all">
              Launch Project
            </Link>
          </div>
        </div>
      </header>
    );
  }

  const navLinks = [
    { href: `/projects/${activeProjectId}/dashboard`, label: 'Dashboard', icon: LayoutDashboard },
    { href: `/projects/${activeProjectId}/concepts`, label: 'Concepts', icon: GitFork },
    { href: `/projects/${activeProjectId}/graph`, label: 'Knowledge Graph', icon: Network },
    { href: `/projects/[id]/gaps`.replace('[id]', activeProjectId), label: 'Gap Finder', icon: Target },
    { href: `/projects/${activeProjectId}/compare`, label: 'Compare', icon: Columns },
    { href: `/projects/${activeProjectId}/citations`, label: 'Citations', icon: Quote },
    { href: `/projects/${activeProjectId}/roadmap`, label: 'Roadmap', icon: Map },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand & Active Project indicator */}
        <div className="flex items-center gap-4 min-w-max">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Compass className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-900 text-base tracking-tight">ResearchPilot</span>
          </Link>

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-1.5 bg-slate-100/80 px-3 py-1 rounded-lg border border-slate-200 text-xs text-slate-700">
            <span className="font-medium truncate max-w-[180px]">{activeProjectTitle}</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>

        {/* Center: Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/projects/new"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">New Project</span>
          </Link>

          <button
            onClick={toggleMentor}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all shadow-sm ${
              isMentorOpen
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>AI Mentor</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-subtle" />
          </button>
        </div>
      </div>
    </header>
  );
}
