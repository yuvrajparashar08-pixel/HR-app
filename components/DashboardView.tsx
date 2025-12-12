import React from 'react';
import { Header, Card } from './Shared';
import { ChevronRight, CheckSquare, Download } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Cell } from 'recharts';
import { ViewState } from '../types';

interface DashboardViewProps {
  onNavigate: (view: ViewState) => void;
  onSelectLocation: (location: string) => void;
  installPrompt?: any;
  onInstall?: () => void;
}

const data = [
  { name: 'Goals Set', value: 15 },
  { name: 'Progress', value: 35 },
  { name: 'Feedback', value: 28 },
  { name: 'Achieved', value: 45 },
];

const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, onSelectLocation, installPrompt, onInstall }) => {
  
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'HR Connect',
          text: 'Manage your HR tasks with HR Connect Mobile.',
          url: url,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard! Open this URL on your mobile device: ' + url);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header 
        title="Dashboard" 
        onProfileClick={() => onNavigate('profile')} 
        showShare
        onShareClick={handleShare}
      />

      <div className="p-6 flex-1 overflow-y-auto pb-20 no-scrollbar">
        
        {/* Install App Banner (Only visible if installable) */}
        {installPrompt && onInstall && (
          <div className="mb-8">
            <button 
              onClick={onInstall}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl p-4 shadow-lg flex items-center justify-between group active:scale-95 transition-all"
            >
              <div className="flex items-center gap-3">
                 <div className="bg-white/20 p-2 rounded-full">
                    <Download className="text-white" size={20} />
                 </div>
                 <div className="text-left">
                    <h3 className="font-bold text-white text-sm">Install HR Connect</h3>
                    <p className="text-white/80 text-xs">Add to your home screen</p>
                 </div>
              </div>
              <ChevronRight className="text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" size={20} />
            </button>
          </div>
        )}

        {/* Employee Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Employee</h2>
          <div className="grid grid-cols-3 gap-4">
            <button onClick={() => onNavigate('new-employee')} className="bg-gray-200 hover:bg-gray-300 transition-colors rounded-3xl aspect-[4/3] flex items-center justify-center p-2 shadow-inner active:scale-95">
               <span className="text-[10px] font-bold text-gray-700 text-center">New employee</span>
            </button>
            <button onClick={() => onNavigate('performance')} className="bg-gray-200 hover:bg-gray-300 transition-colors rounded-3xl aspect-[4/3] flex items-center justify-center p-2 shadow-inner active:scale-95">
               <span className="text-[10px] font-bold text-gray-700 text-center">Performance</span>
            </button>
            <button onClick={() => onNavigate('inbox')} className="bg-gray-200 hover:bg-gray-300 transition-colors rounded-3xl aspect-[4/3] flex items-center justify-center p-2 shadow-inner active:scale-95">
               <span className="text-[10px] font-bold text-gray-700 text-center">Messaging hub</span>
            </button>
            <button onClick={() => onNavigate('alerts')} className="bg-gray-200 hover:bg-gray-300 transition-colors rounded-3xl aspect-[4/3] flex items-center justify-center p-2 shadow-inner active:scale-95">
               <span className="text-[10px] font-bold text-gray-700 text-center">Alerts</span>
            </button>
            <button onClick={() => onNavigate('teams')} className="bg-gray-200 hover:bg-gray-300 transition-colors rounded-3xl aspect-[4/3] flex items-center justify-center p-2 shadow-inner active:scale-95">
               <span className="text-[10px] font-bold text-gray-700 text-center">Teams</span>
            </button>
            <button onClick={() => onNavigate('explore')} className="bg-transparent border-2 border-white/20 hover:bg-white/10 transition-colors rounded-3xl aspect-[4/3] flex flex-col items-center justify-center p-2 active:scale-95">
               <ChevronRight className="text-white mb-1" />
               <span className="text-[10px] font-bold text-white text-center">Explore</span>
            </button>
          </div>
        </section>

        {/* Quick Task Access */}
        <section className="mb-8">
          <Card onClick={() => onNavigate('tasks')} className="flex items-center justify-between !py-4 !px-5 active:scale-95 transition-transform">
             <div className="flex items-center gap-3">
               <div className="bg-purple-100 p-2 rounded-lg">
                 <CheckSquare className="text-purple-700" size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-gray-800 text-sm">My Tasks</h3>
                 <p className="text-xs text-gray-500">3 Pending items</p>
               </div>
             </div>
             <ChevronRight className="text-gray-400" size={18} />
          </Card>
        </section>

        {/* Performance Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Performance</h2>
          <div onClick={() => onNavigate('performance')} className="bg-[#2d2455] rounded-xl p-4 shadow-lg border border-white/5 cursor-pointer hover:bg-[#362b66] transition-colors">
             <div className="h-48 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={data} barSize={32}>
                    <XAxis 
                      dataKey="name" 
                      tick={{fill: 'white', fontSize: 10}} 
                      axisLine={false} 
                      tickLine={false}
                      interval={0}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 3 ? '#93c5fd' : '#7dd3fc'} fillOpacity={0.8} />
                      ))}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>
        </section>

        {/* Team Locations Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Team Locations</h2>
          <div className="space-y-3">
            {['New York, USA', 'London, UK', 'Paris, France', 'Sydney, Australia'].map((loc, i) => (
              <div 
                key={i} 
                onClick={() => onSelectLocation(loc)}
                className="flex justify-between items-center text-white/80 border-b border-white/10 pb-2 last:border-0 hover:text-white hover:pl-2 transition-all cursor-pointer group"
              >
                <span className="text-sm font-medium">{loc}</span>
                <ChevronRight size={16} className="text-white/30 group-hover:text-white" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DashboardView;