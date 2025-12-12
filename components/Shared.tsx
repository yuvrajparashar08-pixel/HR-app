import React from 'react';
import { Menu, User, ChevronLeft, Share2 } from 'lucide-react';

interface HeaderProps {
  title: string;
  showMenu?: boolean;
  showProfile?: boolean;
  showShare?: boolean;
  onMenuClick?: () => void;
  onProfileClick?: () => void;
  onBackClick?: () => void;
  onShareClick?: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  showMenu = true, 
  showProfile = true,
  showShare = false,
  onMenuClick,
  onProfileClick,
  onBackClick,
  onShareClick,
  className = ""
}) => {
  return (
    <div className={`flex items-center justify-between px-6 py-5 bg-white shadow-sm z-10 sticky top-0 ${className}`}>
      <div className="flex items-center gap-3">
        {onBackClick ? (
          <button onClick={onBackClick} className="text-gray-600 hover:text-gray-900 transition-colors">
            <ChevronLeft size={24} />
          </button>
        ) : showMenu && (
          <button onClick={onMenuClick} className="text-gray-600 hover:text-gray-900 transition-colors">
            <Menu size={24} />
          </button>
        )}
      </div>
      
      <h1 className="text-lg font-semibold text-gray-800 tracking-wide">{title}</h1>
      
      <div className="flex items-center gap-3">
        {showShare && (
          <button onClick={onShareClick} className="text-gray-600 hover:text-purple-600 transition-colors p-1">
            <Share2 size={20} />
          </button>
        )}
        {showProfile && (
          <button onClick={onProfileClick} className="text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 rounded-full p-1">
            <User size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = "", onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-5 ${onClick ? 'cursor-pointer hover:bg-white/95 transition-all' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex justify-center bg-gray-900">
      <div className="w-full max-w-md h-[100dvh] bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f] overflow-y-auto no-scrollbar relative flex flex-col shadow-2xl">
        {children}
      </div>
    </div>
  );
};