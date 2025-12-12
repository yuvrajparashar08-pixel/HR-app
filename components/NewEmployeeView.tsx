import React from 'react';
import { Header, Card } from './Shared';
import { UserPlus, Briefcase, Calendar, CheckCircle } from 'lucide-react';

interface NewEmployeeViewProps {
  onBack: () => void;
}

const NewEmployeeView: React.FC<NewEmployeeViewProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="Onboard Talent" onBackClick={onBack} />
      
      <div className="p-6 overflow-y-auto no-scrollbar pb-20">
        {/* Progress Flow */}
        <div className="mb-8 overflow-x-auto no-scrollbar">
           <div className="flex items-center min-w-max gap-2">
              <div className="flex flex-col items-center gap-1">
                 <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-xs"><CheckCircle size={16}/></div>
                 <span className="text-[10px] text-green-400 font-medium">Details</span>
              </div>
              <div className="w-12 h-0.5 bg-green-500/50"></div>
              <div className="flex flex-col items-center gap-1">
                 <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-xs">2</div>
                 <span className="text-[10px] text-white font-medium">Role</span>
              </div>
              <div className="w-12 h-0.5 bg-white/20"></div>
              <div className="flex flex-col items-center gap-1">
                 <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/50 font-bold text-xs">3</div>
                 <span className="text-[10px] text-white/30 font-medium">Docs</span>
              </div>
              <div className="w-12 h-0.5 bg-white/20"></div>
              <div className="flex flex-col items-center gap-1">
                 <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/50 font-bold text-xs">4</div>
                 <span className="text-[10px] text-white/30 font-medium">Review</span>
              </div>
           </div>
        </div>

        <h2 className="text-white text-lg font-bold mb-4">Candidate Information</h2>

        <form className="space-y-4">
          <Card className="space-y-4">
             <div className="flex items-center gap-3 mb-2 border-b border-gray-100 pb-2">
               <UserPlus className="text-purple-600" size={20} />
               <h3 className="font-bold text-gray-800">Personal Details</h3>
             </div>
             
             <div className="space-y-1">
               <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
               <input type="text" placeholder="e.g. Sarah Johnson" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none" />
             </div>

             <div className="space-y-1">
               <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
               <input type="email" placeholder="sarah@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none" />
             </div>
          </Card>

          <Card className="space-y-4">
             <div className="flex items-center gap-3 mb-2 border-b border-gray-100 pb-2">
               <Briefcase className="text-purple-600" size={20} />
               <h3 className="font-bold text-gray-800">Position Details</h3>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Department</label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm outline-none">
                    <option>Engineering</option>
                    <option>Design</option>
                    <option>HR</option>
                    <option>Sales</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Role</label>
                  <input type="text" placeholder="Senior Dev" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm outline-none" />
                </div>
             </div>

             <div className="space-y-1">
               <label className="text-xs font-bold text-gray-500 uppercase">Start Date</label>
               <div className="relative">
                 <input type="date" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm outline-none" />
                 <Calendar className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={16} />
               </div>
             </div>
          </Card>

          <button className="w-full bg-[#5a4496] text-white font-bold py-4 rounded-xl shadow-lg mt-4 active:scale-95 transition-transform">
            Proceed to Documents
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewEmployeeView;