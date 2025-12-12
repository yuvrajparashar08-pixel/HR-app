import React from 'react';
import { Header, Card } from './Shared';
import { TrendingUp, Globe, Award, Zap } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

interface ExploreViewProps {
  onBack: () => void;
}

const data = [
  { name: 'Mon', engagement: 40 },
  { name: 'Tue', engagement: 60 },
  { name: 'Wed', engagement: 55 },
  { name: 'Thu', engagement: 80 },
  { name: 'Fri', engagement: 70 },
  { name: 'Sat', engagement: 90 },
];

const ExploreView: React.FC<ExploreViewProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="Explore" onBackClick={onBack} />
      
      <div className="p-6 overflow-y-auto no-scrollbar pb-20">
        
        {/* Engagement Chart */}
        <Card className="mb-6 !bg-gradient-to-r from-purple-900 to-indigo-900 border border-white/10">
           <div className="flex items-center justify-between mb-4">
             <h3 className="text-white font-bold flex items-center gap-2">
               <TrendingUp size={16} className="text-green-400" /> Company Engagement
             </h3>
           </div>
           <div className="h-32 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={data}>
                 <Line type="monotone" dataKey="engagement" stroke="#c084fc" strokeWidth={3} dot={{r: 3, fill: 'white'}} />
                 <RechartsTooltip contentStyle={{backgroundColor: '#1f2937', border: 'none', color: '#fff'}} />
               </LineChart>
             </ResponsiveContainer>
           </div>
        </Card>

        <h2 className="text-white text-lg font-bold mb-4">Trending Now</h2>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
           <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-colors cursor-pointer">
              <Globe className="text-blue-300 mb-2" size={24} />
              <h4 className="text-white font-bold text-sm">Global Summit</h4>
              <p className="text-white/50 text-[10px] mt-1">Join the virtual event.</p>
           </div>
           <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-colors cursor-pointer">
              <Award className="text-yellow-300 mb-2" size={24} />
              <h4 className="text-white font-bold text-sm">Awards 2024</h4>
              <p className="text-white/50 text-[10px] mt-1">Nominations open.</p>
           </div>
        </div>

        <h2 className="text-white text-lg font-bold mb-4">Latest News</h2>
        <div className="space-y-4">
           {[1, 2].map((i) => (
             <div key={i} className="bg-white rounded-xl overflow-hidden flex shadow-lg">
                <div className="w-24 bg-gray-300 flex items-center justify-center">
                   <Zap className="text-gray-500" />
                </div>
                <div className="p-3 flex-1">
                   <span className="text-[10px] text-purple-600 font-bold uppercase">Technology</span>
                   <h4 className="text-gray-900 font-bold text-sm leading-tight mt-1">HR Connect 2.0 launches with AI features</h4>
                   <p className="text-gray-500 text-xs mt-1">Read about the new update...</p>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreView;