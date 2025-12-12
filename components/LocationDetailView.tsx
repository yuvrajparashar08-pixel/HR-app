import React from 'react';
import { Header, Card } from './Shared';
import { MapPin, Users, Building, Clock } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

interface LocationDetailViewProps {
  location: string;
  onBack: () => void;
}

const LocationDetailView: React.FC<LocationDetailViewProps> = ({ location, onBack }) => {
  // Generate slightly random data based on location string length to fake dynamic data
  const seed = location.length;
  const attendanceData = [
    { day: 'M', value: 60 + (seed % 20) },
    { day: 'T', value: 80 - (seed % 10) },
    { day: 'W', value: 90 - (seed % 5) },
    { day: 'T', value: 85 + (seed % 5) },
    { day: 'F', value: 50 + (seed % 10) },
  ];

  const city = location.split(',')[0];
  const country = location.split(',')[1];

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title={city} onBackClick={onBack} />
      
      <div className="relative h-48 bg-gray-800 overflow-hidden">
        {/* Placeholder for a map or city image */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e3f] to-transparent opacity-90 z-10"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
           <MapPin size={64} className="text-white" />
        </div>
        <div className="absolute bottom-4 left-6 z-20">
          <h1 className="text-3xl font-bold text-white">{city}</h1>
          <p className="text-white/70 text-sm flex items-center gap-1"><GlobeIcon size={12}/> {country}</p>
        </div>
      </div>

      <div className="p-6 -mt-6 z-20 overflow-y-auto no-scrollbar pb-20">
         <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="flex flex-col items-center justify-center !py-4">
               <Users className="text-purple-600 mb-2" />
               <h3 className="text-2xl font-bold text-gray-800">{120 + seed * 2}</h3>
               <p className="text-xs text-gray-500">Employees</p>
            </Card>
            <Card className="flex flex-col items-center justify-center !py-4">
               <Building className="text-blue-600 mb-2" />
               <h3 className="text-2xl font-bold text-gray-800">{85 + (seed % 10)}%</h3>
               <p className="text-xs text-gray-500">Capacity</p>
            </Card>
         </div>

         <Card className="mb-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={16} className="text-gray-500"/> Office Attendance
            </h3>
            <div className="h-40">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={attendanceData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: 8}} />
                    <Bar dataKey="value" fill="#8884d8" radius={[4, 4, 0, 0]} barSize={20} />
                 </BarChart>
               </ResponsiveContainer>
            </div>
         </Card>

         <h3 className="text-white font-bold mb-3">Office Updates</h3>
         <div className="space-y-3">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-md border border-white/5">
               <h4 className="text-white text-sm font-bold">Cafeteria Menu Updated</h4>
               <p className="text-white/60 text-xs mt-1">Check out the new vegan options available starting Monday.</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-md border border-white/5">
               <h4 className="text-white text-sm font-bold">Maintenance Notice</h4>
               <p className="text-white/60 text-xs mt-1">Elevator B will be down for service on Saturday.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

const GlobeIcon = ({size}: {size: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

export default LocationDetailView;