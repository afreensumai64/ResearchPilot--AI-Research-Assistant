import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import AIMentorPanel from '@/components/mentor/AIMentorPanel';
import CitationModal from '@/components/citations/CitationModal';

export const metadata: Metadata = {
  title: 'ResearchPilot — AI-Powered Research Strategy Platform',
  description: 'Multi-agent RAG research platform with Knowledge Graphs, Research Gap Detection, Roadmaps, and docked AI Mentor.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-indigo-100 selection:text-indigo-900">
        <Navbar />
        <div className="flex-1 flex w-full">
          <main className="flex-1 overflow-x-hidden min-h-[calc(100vh-4rem)]">
            {children}
          </main>
          <AIMentorPanel />
        </div>
        <CitationModal />
      </body>
    </html>
  );
}
