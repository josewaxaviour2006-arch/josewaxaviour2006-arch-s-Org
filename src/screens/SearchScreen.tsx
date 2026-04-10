import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter, ChevronRight, Droplets, Navigation, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { extractSearchDetails } from '../services/geminiService';

export default function SearchScreen() {
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [smartQuery, setSmartQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  const bloodGroups = ['All', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  const donors = [
    { id: 1, name: 'John Doe', group: 'O+', distance: '0.8 km', location: 'Central Park', available: true },
    { id: 2, name: 'Sarah Wilson', group: 'A-', distance: '1.2 km', location: 'West End', available: true },
    { id: 3, name: 'Mike Ross', group: 'B+', distance: '2.5 km', location: 'North Square', available: false },
    { id: 4, name: 'Emma Watson', group: 'O+', distance: '3.1 km', location: 'East Side', available: true },
  ];

  const handleSmartSearch = async () => {
    if (!smartQuery.trim()) return;
    
    setIsAiLoading(true);
    const details = await extractSearchDetails(smartQuery);
    setIsAiLoading(false);
    
    if (details) {
      if (details.bloodGroup && bloodGroups.includes(details.bloodGroup)) {
        setSelectedGroup(details.bloodGroup);
      }
      // In a real app, we would also use details.location to center the map
      if (details.location) {
        console.log("AI extracted location:", details.location);
      }
    }
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsLocating(false);
          // Fallback to a default location for demo
          setUserLocation({ lat: 40.7128, lng: -74.0060 });
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
      setIsLocating(false);
    }
  };

  const filteredDonors = selectedGroup === 'All' 
    ? donors 
    : donors.filter(d => d.group === selectedGroup);

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Map Section */}
      <div className="relative h-80 bg-slate-200 overflow-hidden">
        {/* Simulated Map Grid */}
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'linear-gradient(#1D3557 1px, transparent 1px), linear-gradient(90deg, #1D3557 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}></div>
        
        {/* User Location Marker */}
        {userLocation && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg relative">
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-40"></div>
            </div>
          </motion.div>
        )}

        {/* Donor Markers (Simulated) */}
        {donors.map((donor, i) => (
          <motion.div 
            key={donor.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="absolute"
            style={{ 
              top: `${20 + (i * 15)}%`, 
              left: `${15 + (i * 20)}%` 
            }}
          >
            <div className={`p-1.5 rounded-full shadow-md border-2 border-white ${donor.available ? 'bg-primary' : 'bg-slate-400'}`}>
              <Droplets className="w-3 h-3 text-white" />
            </div>
          </motion.div>
        ))}

        {/* Search & Location Controls */}
        <div className="absolute top-12 left-6 right-6 space-y-3">
          {/* Smart Search Bar */}
          <div className="bg-white rounded-2xl shadow-xl p-2 flex items-center gap-2 border-2 border-primary/20">
            <Sparkles className="w-5 h-5 text-primary ml-2" />
            <input 
              type="text" 
              value={smartQuery}
              onChange={(e) => setSmartQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch()}
              placeholder="Try: 'O+ near Chennai'..." 
              className="flex-grow bg-transparent border-none focus:ring-0 text-sm py-2"
            />
            <button 
              onClick={handleSmartSearch}
              disabled={isAiLoading}
              className="bg-primary p-2 rounded-xl text-white disabled:opacity-50"
            >
              {isAiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={handleGetLocation}
              disabled={isLocating}
              className="bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-[10px] font-bold text-secondary active:scale-95 transition-all disabled:opacity-50"
            >
              <Navigation className={`w-3 h-3 ${isLocating ? 'animate-spin' : ''}`} />
              {userLocation ? 'Location Updated' : 'Get Current Location'}
            </button>
            <button className="bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-[10px] font-bold text-secondary">
              <Filter className="w-3 h-3" />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow bg-white rounded-t-[40px] -mt-10 relative z-10 px-6 pt-8 overflow-y-auto pb-24">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl">Nearby Donors</h2>
          <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
            {filteredDonors.length} Found
          </span>
        </div>

        {/* Blood Group Filter */}
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
          {bloodGroups.map((group) => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all ${
                selectedGroup === group 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110' 
                  : 'bg-background text-secondary/60 hover:bg-secondary/5'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Donor List */}
        <div className="mt-6 space-y-4">
          {filteredDonors.map((donor, index) => (
            <motion.div
              key={donor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-background p-4 rounded-3xl flex items-center gap-4 border border-transparent hover:border-primary/20 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm relative">
                <span className="text-primary font-bold text-lg">{donor.group}</span>
                {donor.available && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-white"></span>
                )}
              </div>
              <div className="flex-grow">
                <h4 className="font-bold text-secondary">{donor.name}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1 text-[10px] text-secondary/40 font-medium">
                    <MapPin className="w-3 h-3" />
                    {donor.location}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-primary font-bold">
                    <ActivityIcon className="w-3 h-3" />
                    {donor.distance}
                  </div>
                </div>
              </div>
              <button className="bg-white p-2 rounded-xl shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}
