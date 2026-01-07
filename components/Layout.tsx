
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#090d14] text-gray-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0c121d] border-b border-gray-800 px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="bg-[#00c853] p-2 rounded-lg">
            <i className="fas fa-robot text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">QUOTEX AI <span className="text-[#00c853]">SIGNAL BOT</span></h1>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">OTC Expert Prediction Engine</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
           <div className="hidden md:flex items-center space-x-2 text-xs text-gray-400 bg-gray-900/50 px-3 py-1 rounded-full border border-gray-800">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
             <span>LIVE OTC FEED CONNECTED</span>
           </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6">
        {children}
      </main>

      {/* Footer / Disclaimer */}
      <footer className="bg-[#0c121d] border-t border-gray-800 p-6 mt-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs text-gray-500 leading-relaxed uppercase tracking-tighter">
            Disclaimer: Trading binary options involves significant risk. This AI tool provides probability-based predictions for educational purposes only. Market patterns can change instantly. Never trade more than you can afford to lose.
          </p>
          <div className="text-[10px] text-gray-700">
            &copy; 2024 QUOTEX AI SIGNAL BOT • PROFESSIONAL EDITION
          </div>
        </div>
      </footer>
    </div>
  );
};
