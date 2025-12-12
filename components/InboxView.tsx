import React, { useState } from 'react';
import { Header } from './Shared';
import { ViewState, FilterType } from '../types';
import { MOCK_MESSAGES } from '../constants';
import { Search, Check, User, Smile, Image as ImageIcon, Paperclip, Send, Calendar, X } from 'lucide-react';

interface InboxViewProps {
  onBack: () => void;
}

const InboxView: React.FC<InboxViewProps> = ({ onBack }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>(FilterType.ALL);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const filteredMessages = MOCK_MESSAGES.filter(msg => {
    // 1. Filter by Tab (Type/Unread)
    let matchesTab = true;
    if (activeFilter === FilterType.UNREAD) matchesTab = msg.unread;
    if (activeFilter === FilterType.ANNOUNCEMENTS) matchesTab = msg.type === 'announcement';
    if (activeFilter === FilterType.DIRECT) matchesTab = msg.type === 'direct';
    
    // 2. Filter by Search Query (Sender or Keyword)
    const query = searchQuery.toLowerCase();
    const matchesSearch = !query || 
      msg.sender.toLowerCase().includes(query) || 
      msg.preview.toLowerCase().includes(query);

    // 3. Filter by Date
    const matchesDate = !dateFilter || msg.date === dateFilter;

    return matchesTab && matchesSearch && matchesDate;
  });

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="Inbox" showMenu onMenuClick={onBack} />

      <div className="flex flex-col flex-1 overflow-hidden relative">
        <div className="px-6 py-4 space-y-4">
          
          {/* Search and Date Filter Row */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-500" />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sender or keywords..." 
                className="w-full pl-10 pr-4 py-3 bg-[#e0dce8] rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="relative">
              <input 
                type="date" 
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="absolute inset-0 opacity-0 w-full cursor-pointer z-10"
              />
              <div className={`p-3 rounded-xl transition-colors flex items-center justify-center ${dateFilter ? 'bg-purple-600 text-white' : 'bg-[#e0dce8] text-gray-600 hover:bg-[#d4d0dc]'}`}>
                <Calendar size={18} />
              </div>
            </div>
          </div>

          {/* Active Date Indicator */}
          {dateFilter && (
            <div className="flex items-center justify-between bg-purple-500/20 px-3 py-2 rounded-lg border border-purple-500/30">
              <span className="text-xs text-purple-200">Filtering by date: <span className="font-bold text-white">{dateFilter}</span></span>
              <button onClick={() => setDateFilter('')} className="text-purple-200 hover:text-white">
                <X size={14} />
              </button>
            </div>
          )}

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {Object.values(FilterType).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === filter 
                    ? 'bg-[#4a3b75] text-white shadow-md' 
                    : 'bg-[#584a80] text-white/70 hover:bg-[#655591]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div className="space-y-4 overflow-y-auto h-[calc(100vh-320px)] no-scrollbar pb-20">
            {filteredMessages.length === 0 ? (
              <div className="text-center py-10 opacity-50">
                <p className="text-white text-sm">No messages found matching your filters.</p>
              </div>
            ) : (
              <>
                {/* Only show Pinned header if there are pinned messages and we aren't heavily filtering */}
                {!searchQuery && !dateFilter && activeFilter === FilterType.ALL && (
                   <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 px-3 py-1 rounded-full text-xs font-bold">
                      <Check size={12} /> Pinned
                   </div>
                )}

                {filteredMessages.map((msg) => (
                  <div key={msg.id} className="flex gap-4 group cursor-pointer">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                        <User className="text-white" size={20} />
                      </div>
                    </div>
                    <div className="flex-1 bg-white rounded-r-xl rounded-bl-xl p-4 shadow-sm relative group-hover:bg-gray-50 transition-colors">
                      {/* Unread indicator */}
                      {msg.unread && (
                        <div className="absolute top-0 left-0 w-full h-full rounded-xl border-l-4 border-purple-500 pointer-events-none"></div>
                      )}
                      
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-gray-800 text-sm">{msg.sender}</h4>
                        <div className="flex flex-col items-end">
                           <span className="text-[10px] text-gray-400">{msg.date}</span>
                           {msg.time && <span className="text-[10px] text-gray-400">{msg.time}</span>}
                        </div>
                      </div>
                      
                      <p className="text-xs text-gray-600 leading-relaxed">{msg.preview}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
            
            {/* Dummy extra content for scroll demo only if not searching */}
            {!searchQuery && !dateFilter && activeFilter === FilterType.ALL && (
              <div className="flex gap-4 group opacity-60">
                  <div className="mt-1">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                      <User className="text-white" size={20} />
                    </div>
                  </div>
                  <div className="flex-1 bg-white rounded-r-xl rounded-bl-xl p-4 shadow-sm">
                    <h4 className="font-bold text-gray-800 text-sm">System</h4>
                    <p className="text-xs text-gray-600 mt-1">Archived messages...</p>
                  </div>
              </div>
            )}
          </div>
        </div>

        {/* Message Input Area */}
        <div className="absolute bottom-6 left-6 right-6 z-10">
           <div className="bg-white rounded-full px-4 py-3 flex items-center gap-3 shadow-2xl">
              <input 
                type="text" 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Message #team-announcement"
                className="flex-1 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
              />
              <button className="text-gray-400 hover:text-gray-600"><Smile size={20} /></button>
              <button className="text-gray-400 hover:text-gray-600"><ImageIcon size={20} /></button>
              <button className="text-gray-400 hover:text-gray-600"><Paperclip size={20} /></button>
              {messageInput && (
                 <button className="bg-purple-600 text-white p-1.5 rounded-full hover:bg-purple-700 transition-colors">
                    <Send size={14} />
                 </button>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default InboxView;