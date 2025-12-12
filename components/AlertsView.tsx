import React from 'react';
import { Header } from './Shared';
import { Bell, AlertTriangle, Clock, FileCheck } from 'lucide-react';

interface AlertsViewProps {
  onBack: () => void;
}

const AlertsView: React.FC<AlertsViewProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="System Alerts" onBackClick={onBack} />
      
      <div className="p-6 space-y-4 overflow-y-auto no-scrollbar">
        {/* Urgent Alert */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
          <div className="flex items-start gap-4">
             <div className="bg-red-500 text-white p-2 rounded-lg">
               <AlertTriangle size={24} />
             </div>
             <div>
               <h3 className="text-white font-bold">Compliance Action Required</h3>
               <p className="text-white/70 text-sm mt-1">Please update your tax residency documents before the end of the fiscal year.</p>
               <button className="mt-3 bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">
                 Update Now
               </button>
             </div>
          </div>
        </div>

        <h2 className="text-white/60 text-xs font-bold uppercase tracking-wider mt-6 mb-2">Recent Notifications</h2>

        {/* Regular Alerts */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl divide-y divide-white/10">
           <div className="p-4 flex gap-4">
             <div className="bg-blue-500/20 text-blue-400 p-2 rounded-full h-fit">
               <Clock size={18} />
             </div>
             <div>
               <h4 className="text-white font-semibold text-sm">Timesheet Reminder</h4>
               <p className="text-white/60 text-xs mt-1">Submit your weekly hours for approval.</p>
               <span className="text-white/30 text-[10px] mt-2 block">2 hours ago</span>
             </div>
           </div>

           <div className="p-4 flex gap-4">
             <div className="bg-green-500/20 text-green-400 p-2 rounded-full h-fit">
               <FileCheck size={18} />
             </div>
             <div>
               <h4 className="text-white font-semibold text-sm">Policy Update</h4>
               <p className="text-white/60 text-xs mt-1">New remote work guidelines have been published.</p>
               <span className="text-white/30 text-[10px] mt-2 block">Yesterday</span>
             </div>
           </div>

           <div className="p-4 flex gap-4">
             <div className="bg-purple-500/20 text-purple-400 p-2 rounded-full h-fit">
               <Bell size={18} />
             </div>
             <div>
               <h4 className="text-white font-semibold text-sm">Team Meeting</h4>
               <p className="text-white/60 text-xs mt-1">All-hands meeting scheduled for Friday 3 PM.</p>
               <span className="text-white/30 text-[10px] mt-2 block">2 days ago</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsView;