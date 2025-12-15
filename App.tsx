import React, { useState } from 'react';
import { WashingMachine, ListChecks, BookOpen, MessageSquare } from 'lucide-react';
import { Tab } from './types';
import SortingWizard from './components/SortingWizard';
import DrawerVisual from './components/DrawerVisual';
import RulesList from './components/RulesList';
import Assistant from './components/Assistant';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.WIZARD);

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <WashingMachine className="w-6 h-6" />
            </div>
            <h1 className="text-lg font-bold text-slate-800">Miele Guide</h1>
          </div>
          <div className="text-xs font-medium text-slate-400">v1.0</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === Tab.WIZARD && <SortingWizard />}
        {activeTab === Tab.DRAWER && <DrawerVisual />}
        {activeTab === Tab.RULES && <RulesList />}
        {activeTab === Tab.ASSISTANT && <Assistant />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 pb-safe safe-area-inset-bottom z-20">
        <div className="max-w-2xl mx-auto flex justify-between">
          <button
            onClick={() => setActiveTab(Tab.WIZARD)}
            className={`flex flex-col items-center justify-center py-3 px-2 w-full transition-colors ${
              activeTab === Tab.WIZARD ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <ListChecks className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium uppercase tracking-wide">Start</span>
          </button>
          
          <button
            onClick={() => setActiveTab(Tab.DRAWER)}
            className={`flex flex-col items-center justify-center py-3 px-2 w-full transition-colors ${
              activeTab === Tab.DRAWER ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <WashingMachine className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium uppercase tracking-wide">Drawer</span>
          </button>

          <button
            onClick={() => setActiveTab(Tab.RULES)}
            className={`flex flex-col items-center justify-center py-3 px-2 w-full transition-colors ${
              activeTab === Tab.RULES ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <BookOpen className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium uppercase tracking-wide">Rules</span>
          </button>

          <button
            onClick={() => setActiveTab(Tab.ASSISTANT)}
            className={`flex flex-col items-center justify-center py-3 px-2 w-full transition-colors ${
              activeTab === Tab.ASSISTANT ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <MessageSquare className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium uppercase tracking-wide">Expert</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;