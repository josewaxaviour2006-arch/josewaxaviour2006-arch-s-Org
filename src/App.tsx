/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import ProfileScreen from './screens/ProfileScreen';
import DonorDetailsScreen from './screens/DonorDetailsScreen';
import RequestBloodScreen from './screens/RequestBloodScreen';
import { HeartPulse, Home, Search, Activity, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'splash' | 'auth' | 'main' | 'donor_details' | 'request_blood';
type Tab = 'home' | 'search' | 'requests' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [prevScreen, setPrevScreen] = useState<Screen>('main');

  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('auth');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
    if ('vibrate' in navigator) {
      const patterns = {
        light: 10,
        medium: 30,
        heavy: 60
      };
      navigator.vibrate(patterns[type]);
    }
  };

  const handleLogin = () => {
    triggerHaptic('medium');
    setCurrentScreen('main');
  };

  const navigateToDetails = () => {
    triggerHaptic('light');
    setPrevScreen(currentScreen);
    setCurrentScreen('donor_details');
  };

  const navigateToRequest = () => {
    triggerHaptic('medium');
    setPrevScreen(currentScreen);
    setCurrentScreen('request_blood');
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen />;
      case 'search': return <SearchScreen />;
      case 'requests': return <div className="h-full flex items-center justify-center text-secondary/40">Requests Coming Soon</div>;
      case 'profile': return <ProfileScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-[450px] bg-white h-screen shadow-2xl relative overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {currentScreen === 'splash' && (
            <motion.div
              key="splash"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full w-full flex flex-col items-center justify-center bg-white"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/40"
              >
                <HeartPulse className="text-white w-12 h-12" />
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-4xl tracking-tighter text-secondary"
              >
                Blood<span className="text-primary">Connect</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-2 text-secondary/40 font-medium"
              >
                Saving Lives Together
              </motion.p>
            </motion.div>
          )}

          {currentScreen === 'auth' && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full"
            >
              <AuthScreen onLogin={handleLogin} />
            </motion.div>
          )}

          {currentScreen === 'main' && (
            <motion.div
              key="main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full relative"
            >
              {renderTab()}
              
              {/* Global Bottom Navigation */}
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-secondary/5 px-8 py-4 flex justify-between items-center z-50">
                <button 
                  onClick={() => { setActiveTab('home'); triggerHaptic('light'); }}
                  className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-primary' : 'text-secondary/40'}`}
                >
                  <Home className="w-6 h-6" />
                  <span className={`text-[10px] ${activeTab === 'home' ? 'font-bold' : 'font-medium'}`}>Home</span>
                </button>
                <button 
                  onClick={() => { setActiveTab('search'); triggerHaptic('light'); }}
                  className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'search' ? 'text-primary' : 'text-secondary/40'}`}
                >
                  <Search className="w-6 h-6" />
                  <span className={`text-[10px] ${activeTab === 'search' ? 'font-bold' : 'font-medium'}`}>Search</span>
                </button>
                <button 
                  onClick={() => { setActiveTab('requests'); triggerHaptic('light'); }}
                  className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'requests' ? 'text-primary' : 'text-secondary/40'}`}
                >
                  <Activity className="w-6 h-6" />
                  <span className={`text-[10px] ${activeTab === 'requests' ? 'font-bold' : 'font-medium'}`}>Requests</span>
                </button>
                <button 
                  onClick={() => { setActiveTab('profile'); triggerHaptic('light'); }}
                  className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-primary' : 'text-secondary/40'}`}
                >
                  <User className="w-6 h-6" />
                  <span className={`text-[10px] ${activeTab === 'profile' ? 'font-bold' : 'font-medium'}`}>Profile</span>
                </button>
              </div>

              {/* Floating Action Button for Demo */}
              <button 
                onClick={navigateToRequest}
                className="absolute bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center z-40 active:scale-90 transition-transform"
              >
                <HeartPulse className="w-6 h-6" />
              </button>
            </motion.div>
          )}

          {currentScreen === 'donor_details' && (
            <motion.div
              key="donor_details"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="h-full"
            >
              <DonorDetailsScreen 
                onBack={() => setCurrentScreen('main')} 
                onRequest={() => setCurrentScreen('request_blood')}
              />
            </motion.div>
          )}

          {currentScreen === 'request_blood' && (
            <motion.div
              key="request_blood"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="h-full"
            >
              <RequestBloodScreen 
                onBack={() => setCurrentScreen('main')} 
                onComplete={() => setCurrentScreen('main')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
