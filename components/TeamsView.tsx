import React from 'react';
import { Header, Card } from './Shared';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Users, MoreHorizontal } from 'lucide-react';

interface TeamsViewProps {
  onBack: () => void;
}

const data = [
  { name: 'Engineering', value: 40 },
  { name: 'Sales', value: 30 },
  { name: 'Marketing', value: 20 },
  { name: 'HR', value: 10 },
];
const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

const TeamsView: React.FC<TeamsViewProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="Teams Structure" onBackClick={onBack} />
      
      <div className="p-6 overflow-y-auto no-scrollbar pb-20">
        <Card className="mb-6 !bg-[#2d2455] border border-white/5">
           <h3 className="text-white font-bold mb-2">Department Distribution</h3>
           <div className="h-48 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={data}
                   cx="50%"
                   cy="50%"
                   innerRadius={40}
                   outerRadius={60}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {data.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip contentStyle={{backgroundColor: '#333', border: 'none', borderRadius: '8px', color: '#fff'}} />
               </PieChart>
             </ResponsiveContainer>
           </div>
           <div className="flex justify-center gap-4 flex-wrap">
             {data.map((entry, index) => (
               <div key={index} className="flex items-center gap-1">
                 <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[index]}}></div>
                 <span className="text-[10px] text-white/70">{entry.name}</span>
               </div>
             ))}
           </div>
        </Card>

        <h2 className="text-white text-lg font-bold mb-4">Team Leads</h2>
        
        <div className="space-y-3">
          {['Engineering', 'Product', 'Marketing', 'Sales'].map((dept, i) => (
             <div key={i} className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm">
               <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                 <Users size={20} className="text-gray-600" />
               </div>
               <div className="flex-1">
                 <h4 className="font-bold text-gray-900 text-sm">{dept} Team</h4>
                 <p className="text-xs text-gray-500">12 Members • Project Alpha</p>
               </div>
               <button className="text-gray-400">
                 <MoreHorizontal size={20} />
               </button>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamsView;