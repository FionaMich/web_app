'use client';

import JudgeControlPanel from '@/components/JudgeControlPanel';

export default function JudgeControlPanelPage() {
  return (
    <div className="min-h-screen bg-[#1A1E24] text-white">
      <div className="container mx-auto p-8">
        {/* Header */}
        <header className="text-center mb-20">
          <h1 
            className="text-[60px] mt-10 font-bold uppercase tracking-widest text-[#FF6B35] neon-glow"
            style={{ fontFamily: 'Orbitron' }}
          >
            JUDGE CONTROL PANEL
          </h1>
        </header>

        {/* Main Content Area */}
        <main>
          <JudgeControlPanel />
        </main>
      </div>
    </div>
  );
}
