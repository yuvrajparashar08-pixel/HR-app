import React, { useState } from 'react';
import { User, Code2, Settings } from 'lucide-react';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, validate here.
    onLogin();
  };

  return (
    <div className="flex flex-col h-full w-full relative p-6">
      {/* Top Bar Decoration */}
      <div className="flex justify-between items-center text-white/50 mb-12 mt-2">
        <span className="text-sm font-medium flex items-center gap-2">
          <div className="w-2 h-2 rotate-45 bg-purple-400"></div>
          Android Compact - 1
        </span>
        <div className="flex gap-4">
           <Code2 size={20} />
        </div>
      </div>

      <div className="absolute top-16 right-6 text-white/30">
        <Settings size={24} />
      </div>

      <div className="flex flex-col items-center justify-center flex-1 mb-20">
        <h1 className="text-4xl font-bold text-white mb-12 tracking-wide text-center">
          HR CONNECT
        </h1>

        <div className="bg-white rounded-3xl p-8 w-full shadow-2xl relative">
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#2d1b5e] p-3 rounded-full border-4 border-[#1a1a40]">
             <User size={32} className="text-white" />
          </div>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Email</label>
              <input 
                type="email" 
                placeholder="Value"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800 placeholder-gray-400 transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Password</label>
              <input 
                type="password" 
                placeholder="Value"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800 placeholder-gray-400 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <a href="#" className="text-sm text-gray-500 hover:text-purple-600 transition-colors font-medium">
              Forgot password?
            </a>

            <button 
              type="submit"
              className="w-full bg-[#5a4496] hover:bg-[#4c3a7d] text-white font-bold py-4 rounded-full mt-4 transition-all shadow-lg active:scale-95"
            >
              LOGIN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
