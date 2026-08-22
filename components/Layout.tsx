
import React from 'react';
import { AppState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppState;
  onTabChange: (tab: AppState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-4xl mx-auto shadow-2xl bg-white border-x border-amber-100">
      <header className="bg-amber-800 text-amber-50 p-6 shadow-md flex justify-between items-center sticky top-0 z-50">
        <div>
          <h1 className="text-2xl font-bold italic">Willow Creek</h1>
          <p className="text-xs uppercase tracking-widest opacity-80">Quiz Club & Adventure</p>
        </div>
        <div className="flex gap-4">
          <i className="fa-solid fa-mug-hot text-2xl"></i>
          <i className="fa-solid fa-mountain text-2xl"></i>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-4 md:p-8 bg-[#faf7f2]">
        {children}
      </main>

      <nav className="bg-white border-t border-amber-100 p-2 sticky bottom-0 flex justify-around items-center z-50">
        <button 
          onClick={() => onTabChange('HOME')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${activeTab === 'HOME' ? 'text-amber-800 scale-110' : 'text-amber-300 hover:text-amber-600'}`}
        >
          <i className="fa-solid fa-house text-xl"></i>
          <span className="text-[10px] mt-1 font-bold">CAFE</span>
        </button>
        <button 
          onClick={() => onTabChange('ADVENTURE')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${activeTab === 'ADVENTURE' ? 'text-blue-600 scale-110' : 'text-blue-200 hover:text-blue-500'}`}
        >
          <i className="fa-solid fa-map-location-dot text-xl"></i>
          <span className="text-[10px] mt-1 font-bold">PEAKS</span>
        </button>
        <button 
          onClick={() => onTabChange('GENERATOR')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${activeTab === 'GENERATOR' ? 'text-emerald-600 scale-110' : 'text-emerald-200 hover:text-emerald-500'}`}
        >
          <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
          <span className="text-[10px] mt-1 font-bold">CREATE</span>
        </button>
        <button 
          onClick={() => onTabChange('STORY')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all ${activeTab === 'STORY' ? 'text-purple-600 scale-110' : 'text-purple-200 hover:text-purple-500'}`}
        >
          <i className="fa-solid fa-scroll text-xl"></i>
          <span className="text-[10px] mt-1 font-bold">BOOK</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
