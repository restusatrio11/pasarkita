import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import SplashScreen from './components/SplashScreen';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import SummaryPage from './components/SummaryPage';
import ProfilePage from './components/ProfilePage';
import CommodityManagement from './components/CommodityManagement';
import './styles/globals.css';

type Screen = 'splash' | 'login' | 'dashboard' | 'transaction' | 'summary' | 'profile' | 'commodities';

interface User {
  username: string;
  storeName: string;
  status: 'approved' | 'pending';
  joinDate: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('pasarkita_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentScreen('dashboard');
    } else {
      // Show splash screen for 2.5 seconds
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('pasarkita_user', JSON.stringify(userData));
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('pasarkita_user');
    setCurrentScreen('login');
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9]">
      <Toaster position="top-center" richColors />
      
      {currentScreen === 'splash' && <SplashScreen />}
      
      {currentScreen === 'login' && (
        <LoginPage onLogin={handleLogin} />
      )}
      
      {currentScreen === 'dashboard' && user && (
        <Dashboard 
          user={user} 
          onNavigate={setCurrentScreen}
        />
      )}
      
      {currentScreen === 'transaction' && user && (
        <TransactionForm 
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}
      
      {currentScreen === 'summary' && user && (
        <SummaryPage 
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}
      
      {currentScreen === 'profile' && user && (
        <ProfilePage 
          user={user}
          onBack={() => setCurrentScreen('dashboard')}
          onLogout={handleLogout}
        />
      )}
      
      {currentScreen === 'commodities' && user && (
        <CommodityManagement 
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}
    </div>
  );
}