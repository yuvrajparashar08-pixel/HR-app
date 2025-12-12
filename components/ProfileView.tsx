import React from 'react';
import { ViewState } from '../types';
import { CURRENT_USER } from '../constants';
import { ChevronLeft, User, BarChart3, Briefcase, FileText } from 'lucide-react';
import { Card } from './Shared';

interface ProfileViewProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
       {/* Custom Header for Profile */}
       <div className="pt-6 px-6 pb-2">
         <div className="flex items-center text-white/50 text-sm mb-4">
            <span className="bg-white/10 px-2 py-1 rounded">Android Compact - 3</span>
         </div>
         <button onClick={onBack} className="text-white hover:text-white/80 transition-colors mb-4">
           <ChevronLeft size={28} />
         </button>
       </div>

       <div className="px-6 pb-24 overflow-y-auto no-scrollbar">
          {/* Profile Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-purple-200 flex items-center justify-center border-4 border-white/10">
               <User size={40} className="text-purple-700" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white uppercase tracking-wider">{CURRENT_USER.name}</h1>
              <p className="text-white/70 text-xs mt-1">{CURRENT_USER.role}</p>
              <p className="text-white/50 text-xs">{CURRENT_USER.email}</p>
            </div>
          </div>

          <div className="space-y-4">
             {/* Job Details */}
             <Card>
               <h3 className="text-gray-900 font-bold mb-3 border-b border-gray-100 pb-2">Job Details</h3>
               <div className="space-y-1 text-sm text-gray-700">
                 <p><span className="font-semibold text-gray-900">Department:</span> {CURRENT_USER.department}</p>
                 <p><span className="font-semibold text-gray-900">Location:</span> {CURRENT_USER.location}</p>
                 <p><span className="font-semibold text-gray-900">Joined:</span> {CURRENT_USER.joined}</p>
               </div>
             </Card>

             {/* Achievements */}
             <Card>
               <h3 className="text-gray-900 font-bold mb-3 border-b border-gray-100 pb-2">Achievements</h3>
               <div className="space-y-2 text-sm text-gray-700">
                 <div className="bg-gray-100 p-2 rounded">
                    <p className="font-semibold text-gray-900">Employee of the Month: June 2021</p>
                 </div>
                 <div className="bg-gray-100 p-2 rounded">
                    <p className="font-semibold text-gray-900">Led Project X to completion</p>
                 </div>
               </div>
             </Card>

             {/* Performance Metrics Small */}
             <Card>
               <h3 className="text-gray-900 font-bold mb-4">Performance Metrics</h3>
               <div className="flex justify-around items-center">
                  <div className="flex flex-col items-center gap-2">
                    <BarChart3 size={24} className="text-gray-800" />
                    <div className="h-1 w-8 bg-gray-800 rounded-full"></div>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Briefcase size={24} />
                    <div className="h-1 w-8 bg-gray-300 rounded-full"></div>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                     <span className="text-xl font-bold text-gray-800 border-2 border-gray-800 rounded px-1">100</span>
                  </div>
               </div>
             </Card>
          </div>
       </div>

       {/* Bottom Actions */}
       <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[#1a1a40] to-transparent flex gap-3 justify-center">
          <button onClick={() => onNavigate('performance')} className="bg-gray-200 text-gray-900 text-xs font-bold py-3 px-6 rounded-full shadow-lg hover:bg-white transition-colors">
            View Performance Reviews
          </button>
          <button onClick={() => onNavigate('inbox')} className="bg-transparent border border-white/30 text-white text-xs font-bold py-3 px-6 rounded-full hover:bg-white/10 transition-colors">
            Message via HR Connect
          </button>
       </div>
    </div>
  );
};

export default ProfileView;
