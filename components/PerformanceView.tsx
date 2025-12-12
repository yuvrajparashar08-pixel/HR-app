import React, { useState } from 'react';
import { Header, Card } from './Shared';
import { ViewState } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface PerformanceViewProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const PerformanceView: React.FC<PerformanceViewProps> = ({ onBack, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'Goals' | 'Feedback'>('Goals');

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="HR Connect" onBackClick={onBack} />
      
      <div className="px-6 py-4">
        <h2 className="text-white text-lg font-bold mb-4">Performance Metrics</h2>

        <Card className="mb-6 !bg-gray-200 !rounded-3xl relative overflow-hidden h-48 flex items-center justify-center">
           <div className="absolute top-4 left-6 text-gray-800 font-bold z-10">Performance Metrics</div>
           {/* Podium Graphic */}
           <div className="flex items-end gap-2 mt-8">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-gray-900 mb-1">2</span>
                <div className="w-10 h-16 bg-black rounded-t-lg"></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-gray-900 mb-1">1</span>
                <div className="w-12 h-24 bg-black rounded-t-lg shadow-xl"></div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-gray-900 mb-1">3</span>
                <div className="w-10 h-12 bg-black rounded-t-lg"></div>
              </div>
           </div>
        </Card>

        {/* Custom Tabs */}
        <div className="bg-white rounded-lg p-1 flex mb-6 relative">
          <div 
             className={`absolute top-1 bottom-1 w-[48%] bg-purple-100 border border-purple-300 rounded transition-all duration-300 ${activeTab === 'Goals' ? 'left-1' : 'left-[51%]'}`}
          ></div>
          <button 
            onClick={() => setActiveTab('Goals')}
            className={`flex-1 z-10 text-center py-2 text-sm font-medium transition-colors ${activeTab === 'Goals' ? 'text-purple-900' : 'text-gray-500'}`}
          >
            Goals
          </button>
          <button 
            onClick={() => setActiveTab('Feedback')}
            className={`flex-1 z-10 text-center py-2 text-sm font-medium transition-colors ${activeTab === 'Feedback' ? 'text-purple-900' : 'text-gray-500'}`}
          >
            Feedback
          </button>
        </div>

        {activeTab === 'Goals' && (
          <Card className="mb-6 min-h-[160px]">
            <h3 className="font-bold text-gray-900 mb-4">Goals</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full flex-shrink-0"></span>
                Provide Skill Development
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full flex-shrink-0"></span>
                Support Health Initiatives
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full flex-shrink-0"></span>
                Track Career Progression
              </li>
            </ul>
          </Card>
        )}

        {activeTab === 'Feedback' && (
          <Card className="mb-6 min-h-[160px]">
             <h3 className="font-bold text-gray-900 mb-4">Feedback</h3>
             <p className="text-sm text-gray-600 italic">"Great leadership on the recent project."</p>
             <p className="text-sm text-gray-600 mt-2 italic">"Consistently meets deadlines."</p>
          </Card>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button className="bg-gray-200 text-gray-800 py-2 rounded-full text-xs font-bold hover:bg-white transition-colors">Policies</button>
          <button className="bg-gray-200 text-gray-800 py-2 rounded-full text-xs font-bold hover:bg-white transition-colors">History</button>
          <button className="bg-gray-200 text-gray-800 py-2 rounded-full text-xs font-bold hover:bg-white transition-colors">Performance</button>
          <button className="bg-gray-200 text-gray-800 py-2 rounded-full text-xs font-bold hover:bg-white transition-colors">Benefits</button>
        </div>

        {/* Bottom Task Item */}
        <div className="bg-white rounded-xl p-4 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="bg-gray-200 p-2 rounded">
               <CheckCircle2 className="text-gray-500" size={24} />
             </div>
             <div>
               <p className="text-xs text-gray-500 font-bold">Tasks</p>
               <p className="text-sm text-gray-800">Compliance and Regulations</p>
             </div>
           </div>
           <div className="w-10 h-6 bg-gray-300 rounded-full relative">
             <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceView;
