import React, { useState } from 'react';
import { Droplet, Sparkles, Info, ArrowDown, Search } from 'lucide-react';

const DrawerVisual: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'main' | 'softener' | 'pre' | null>(null);

  const highlightSection = (section: 'main' | 'softener' | 'pre') => {
    setActiveSection(section);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
      <h2 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
        <Droplet className="w-6 h-6 text-blue-500" />
        Detergent Drawer Guide
      </h2>
      
      <p className="text-slate-500 mb-6 text-center text-sm max-w-md">
        Tap a bottle to see where it goes, or tap the drawer compartments.
      </p>

      {/* Quick Select Buttons */}
      <div className="flex gap-2 mb-8 w-full max-w-lg justify-center">
        <button 
          onClick={() => highlightSection('main')}
          className={`flex-1 p-2 rounded-lg border transition-all flex flex-col items-center gap-1 ${activeSection === 'main' ? 'bg-purple-50 border-purple-500 ring-1 ring-purple-500' : 'bg-white border-slate-200 hover:border-purple-300'}`}
        >
          <div className="w-6 h-8 bg-purple-600 rounded-sm shadow-sm"></div>
          <span className="text-xs font-bold text-slate-700">Coral</span>
        </button>
        <button 
          onClick={() => highlightSection('main')}
          className={`flex-1 p-2 rounded-lg border transition-all flex flex-col items-center gap-1 ${activeSection === 'main' ? 'bg-green-50 border-green-500 ring-1 ring-green-500' : 'bg-white border-slate-200 hover:border-green-300'}`}
        >
          <div className="w-6 h-8 bg-green-600 rounded-sm shadow-sm"></div>
          <span className="text-xs font-bold text-slate-700">Persil</span>
        </button>
        <button 
          onClick={() => highlightSection('softener')}
          className={`flex-1 p-2 rounded-lg border transition-all flex flex-col items-center gap-1 ${activeSection === 'softener' ? 'bg-pink-50 border-pink-500 ring-1 ring-pink-500' : 'bg-white border-slate-200 hover:border-pink-300'}`}
        >
          <div className="w-6 h-8 bg-pink-300 rounded-sm shadow-sm"></div>
          <span className="text-xs font-bold text-slate-700">Softener</span>
        </button>
      </div>

      {/* SVG Container */}
      <div className="relative w-full max-w-lg aspect-[3/1.2] mb-8 select-none">
        <svg viewBox="0 0 600 220" className="w-full h-full drop-shadow-xl">
          {/* Drawer Handle/Frame */}
          <rect x="0" y="0" width="600" height="220" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
          
          {/* Compartment II (Main Wash) - Left */}
          <g 
            onClick={() => setActiveSection('main')}
            className="cursor-pointer transition-all duration-300"
            transform={activeSection === 'main' ? 'translate(0, -5)' : ''}
          >
            {/* Tray */}
            <path d="M 20 20 H 260 V 200 H 20 V 20" fill={activeSection === 'main' ? '#ffffff' : '#e2e8f0'} stroke={activeSection === 'main' ? '#3b82f6' : '#94a3b8'} strokeWidth={activeSection === 'main' ? 4 : 2} />
            
            {/* Symbol II */}
            <text x="140" y="110" textAnchor="middle" className={`text-6xl font-black select-none pointer-events-none ${activeSection === 'main' ? 'fill-slate-800' : 'fill-slate-400'}`}>II</text>
            <text x="140" y="150" textAnchor="middle" className={`text-sm font-bold select-none pointer-events-none uppercase tracking-widest ${activeSection === 'main' ? 'fill-blue-600' : 'fill-slate-500'}`}>Main Wash</text>
            
            {/* Active Indicator Arrow */}
            {activeSection === 'main' && (
              <path d="M 140 10 L 130 -10 H 150 Z" fill="#3b82f6" transform="translate(0, 10)" />
            )}
          </g>

          {/* Compartment Flower (Softener) - Middle */}
          <g 
            onClick={() => setActiveSection('softener')}
            className="cursor-pointer transition-all duration-300"
            transform={activeSection === 'softener' ? 'translate(0, -5)' : ''}
          >
            {/* Tray */}
            <path d="M 270 20 H 390 V 200 H 270 V 20" fill={activeSection === 'softener' ? '#ffffff' : '#e2e8f0'} stroke={activeSection === 'softener' ? '#ec4899' : '#94a3b8'} strokeWidth={activeSection === 'softener' ? 4 : 2} />
            
            {/* Flower Icon */}
            <circle cx="330" cy="90" r="12" fill="none" stroke={activeSection === 'softener' ? '#ec4899' : '#94a3b8'} strokeWidth="3" />
            <path d="M 330 78 V 65 M 330 102 V 115 M 318 90 H 305 M 342 90 H 355 M 322 82 L 312 72 M 338 98 L 348 108 M 322 98 L 312 108 M 338 82 L 348 72" stroke={activeSection === 'softener' ? '#ec4899' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" />
            
            <text x="330" y="150" textAnchor="middle" className={`text-xs font-bold select-none pointer-events-none uppercase tracking-wider ${activeSection === 'softener' ? 'fill-pink-600' : 'fill-slate-500'}`}>Softener</text>
             {/* Active Indicator Arrow */}
             {activeSection === 'softener' && (
              <path d="M 330 10 L 320 -10 H 340 Z" fill="#ec4899" transform="translate(0, 10)" />
            )}
          </g>

          {/* Compartment I (Pre-wash) - Right */}
          <g 
            onClick={() => setActiveSection('pre')}
            className="cursor-pointer transition-all duration-300"
            transform={activeSection === 'pre' ? 'translate(0, -5)' : ''}
          >
            <path d="M 400 20 H 580 V 200 H 400 V 20" fill={activeSection === 'pre' ? '#ffffff' : '#e2e8f0'} stroke={activeSection === 'pre' ? '#64748b' : '#94a3b8'} strokeWidth={activeSection === 'pre' ? 4 : 2} />
            <text x="490" y="110" textAnchor="middle" className={`text-6xl font-black select-none pointer-events-none ${activeSection === 'pre' ? 'fill-slate-800' : 'fill-slate-400'}`}>I</text>
            <text x="490" y="150" textAnchor="middle" className={`text-sm font-bold select-none pointer-events-none uppercase tracking-widest ${activeSection === 'pre' ? 'fill-slate-600' : 'fill-slate-500'}`}>Pre-Wash</text>
          </g>
        </svg>

        {/* Labels Overlay for accessibility/clarity */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-[10px] px-3 py-1 rounded-full pointer-events-none shadow-md">
          Miele W1 Drawer Layout
        </div>
      </div>

      {/* Dynamic Info Panel */}
      <div className={`w-full rounded-xl min-h-[160px] border transition-colors duration-300 relative overflow-hidden ${
        activeSection === 'main' ? 'bg-blue-50 border-blue-200' : 
        activeSection === 'softener' ? 'bg-pink-50 border-pink-200' :
        activeSection === 'pre' ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-100'
      }`}>
        
        {!activeSection && (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 p-6">
             <Search className="w-8 h-8 mb-2 opacity-50" />
             <p className="font-medium">Tap a compartment above</p>
          </div>
        )}

        {activeSection === 'main' && (
          <div className="animate-fade-in p-6">
            <h3 className="font-bold text-blue-900 text-lg mb-4 flex items-center gap-2 border-b border-blue-200 pb-2">
              <span className="text-2xl">II</span> Main Wash
            </h3>
            <div className="flex items-start gap-4">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-purple-100 shadow-sm">
                   <div className="w-8 h-10 bg-purple-600 rounded flex-shrink-0"></div>
                   <div>
                     <span className="font-bold text-slate-800 block text-sm">Coral</span>
                     <span className="text-xs text-slate-500">Colored / Dark items</span>
                   </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-green-100 shadow-sm">
                   <div className="w-8 h-10 bg-green-600 rounded flex-shrink-0"></div>
                   <div>
                     <span className="font-bold text-slate-800 block text-sm">Persil</span>
                     <span className="text-xs text-slate-500">Whites / Towels / Sheets</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'softener' && (
          <div className="animate-fade-in p-6">
             <h3 className="font-bold text-pink-900 text-lg mb-4 flex items-center gap-2 border-b border-pink-200 pb-2">
              <span className="text-2xl">❀</span> Softener
            </h3>
            <div className="flex items-center gap-4 bg-white p-3 rounded-lg border border-pink-100 shadow-sm mb-4">
                <div className="w-8 h-10 bg-pink-300 rounded flex-shrink-0"></div>
                <div>
                  <span className="font-bold text-slate-800 block text-sm">Fabric Softener</span>
                  <span className="text-xs text-slate-500">Any brand (Pink liquid usually)</span>
                </div>
            </div>
            <div className="text-xs text-pink-800 bg-pink-100 p-2 rounded flex items-start gap-2">
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>Fill only to the "MAX" grid line. Do not overfill.</span>
            </div>
          </div>
        )}

        {activeSection === 'pre' && (
          <div className="animate-fade-in p-6">
            <h3 className="font-bold text-slate-800 text-lg mb-2 flex items-center gap-2 border-b border-slate-200 pb-2">
              <span className="text-2xl">I</span> Pre-Wash
            </h3>
            <p className="text-slate-600 text-sm">
              Keep empty for 99% of washes. Only use if you explicitly select the "Pre-wash" button on the machine panel for mud/heavy soiling.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DrawerVisual;