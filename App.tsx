import React, { useState, useEffect } from 'react';
import { AppLayout } from './components/Shared';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import ProfileView from './components/ProfileView';
import PerformanceView from './components/PerformanceView';
import InboxView from './components/InboxView';
import TasksView from './components/TasksView';
import NewEmployeeView from './components/NewEmployeeView';
import AlertsView from './components/AlertsView';
import TeamsView from './components/TeamsView';
import ExploreView from './components/ExploreView';
import LocationDetailView from './components/LocationDetailView';
import { ViewState } from './types';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface HistoryItem {
  view: ViewState;
  location?: string;
}

function App() {
  // Navigation State
  const [history, setHistory] = useState<HistoryItem[]>([{ view: 'login' }]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // PWA Install State
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  // Capture the PWA install prompt event
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    // Show the install prompt
    installPrompt.prompt();
    // Wait for the user to respond to the prompt
    const { outcome } = await installPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    // We've used the prompt, and can't use it again, throw it away
    setInstallPrompt(null);
  };

  // Derived state
  const currentItem = history[currentIndex];
  const currentView = currentItem.view;
  const currentLocation = currentItem.location || 'New York, USA';

  // Navigation Handlers
  const navigate = (view: ViewState, location?: string) => {
    // If we are in the middle of history, discard the future
    const newHistory = history.slice(0, currentIndex + 1);
    // Push new state
    newHistory.push({ view, location });
    setHistory(newHistory);
    setCurrentIndex(newHistory.length - 1);
  };

  const goBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const goForward = () => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const resetApp = () => {
    setHistory([{ view: 'login' }]);
    setCurrentIndex(0);
  };

  // View Renderer
  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <LoginView onLogin={() => navigate('dashboard')} />;
      case 'dashboard':
        return (
          <DashboardView 
            onNavigate={(v) => navigate(v)} 
            onSelectLocation={(loc) => navigate('location-detail', loc)} 
            installPrompt={installPrompt}
            onInstall={handleInstallClick}
          />
        );
      case 'profile':
        return <ProfileView onBack={() => navigate('dashboard')} onNavigate={(v) => navigate(v)} />;
      case 'performance':
        return <PerformanceView onBack={() => navigate('dashboard')} onNavigate={(v) => navigate(v)} />;
      case 'inbox':
        return <InboxView onBack={() => navigate('dashboard')} />;
      case 'tasks':
        return <TasksView onBack={() => navigate('dashboard')} />;
      case 'new-employee':
        return <NewEmployeeView onBack={() => navigate('dashboard')} />;
      case 'alerts':
        return <AlertsView onBack={() => navigate('dashboard')} />;
      case 'teams':
        return <TeamsView onBack={() => navigate('dashboard')} />;
      case 'explore':
        return <ExploreView onBack={() => navigate('dashboard')} />;
      case 'location-detail':
        return <LocationDetailView location={currentLocation} onBack={() => navigate('dashboard')} />;
      default:
        return <LoginView onLogin={() => navigate('dashboard')} />;
    }
  };

  return (
    <div className="relative flex justify-center w-full bg-gray-900">
      <AppLayout>
        {renderView()}
      </AppLayout>

      {/* Global Navigation Controls */}
      {currentView !== 'login' && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-2 px-2 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl">
          <button 
            onClick={goBack} 
            disabled={currentIndex === 0}
            className={`p-3 rounded-full transition-all ${
              currentIndex === 0 
                ? 'text-white/20 cursor-not-allowed' 
                : 'text-white hover:bg-white/20 active:scale-95'
            }`}
            title="Go Back"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="w-px h-6 bg-white/10"></div>

          <button 
            onClick={goForward} 
            disabled={currentIndex === history.length - 1}
            className={`p-3 rounded-full transition-all ${
              currentIndex === history.length - 1
                ? 'text-white/20 cursor-not-allowed' 
                : 'text-white hover:bg-white/20 active:scale-95'
            }`}
            title="Go Forward"
          >
            <ChevronRight size={24} />
          </button>

          {/* Optional: Home/Reset for easier demo navigation */}
          <div className="w-px h-6 bg-white/10"></div>
           <button 
            onClick={resetApp}
            className="p-3 rounded-full text-white/50 hover:text-white hover:bg-white/20 transition-all active:scale-95"
            title="Reset to Login"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;