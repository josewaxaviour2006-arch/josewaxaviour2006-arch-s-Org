import React, { useState } from 'react';
import { 
  Settings, 
  LogOut, 
  ChevronRight, 
  Heart, 
  Award, 
  Clock, 
  Shield,
  Edit2,
  ToggleLeft,
  ToggleRight,
  Droplets
} from 'lucide-react';
import { motion } from 'motion/react';

export default function ProfileScreen() {
  const [isAvailable, setIsAvailable] = useState(true);

  const donationHistory = [
    { id: 1, date: 'Jan 15, 2026', location: 'City Blood Bank', status: 'Completed' },
    { id: 2, date: 'Oct 10, 2025', location: 'Red Cross Center', status: 'Completed' },
  ];

  const menuItems = [
    { icon: Shield, label: 'Medical Records', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Award, label: 'Badges & Rewards', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: Settings, label: 'Settings', color: 'text-slate-500', bg: 'bg-slate-50' },
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-8 bg-white rounded-b-[40px] shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl">Profile</h1>
          <button className="p-2 bg-background rounded-xl">
            <Edit2 className="w-5 h-5 text-secondary" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-3xl overflow-hidden bg-slate-100 border-2 border-primary/10">
              <img 
                src="https://picsum.photos/seed/user123/200/200" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full border-4 border-white"></div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-secondary">Alex Johnson</h2>
            <p className="text-sm text-secondary/40 font-medium">alex.j@example.com</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">O+ Positive</span>
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="bg-background p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-lg font-bold text-secondary">04</p>
              <p className="text-[10px] text-secondary/40 font-bold uppercase">Lives Saved</p>
            </div>
          </div>
          <div className="bg-background p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-lg font-bold text-secondary">Gold</p>
              <p className="text-[10px] text-secondary/40 font-bold uppercase">Donor Rank</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto px-6 py-6 space-y-6 pb-24">
        {/* Availability Toggle */}
        <div className="bg-white p-5 rounded-3xl flex items-center justify-between shadow-sm border border-secondary/5">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isAvailable ? 'bg-accent/10 text-accent' : 'bg-slate-100 text-slate-400'}`}>
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-secondary">Available to Donate</p>
              <p className="text-xs text-secondary/40">Visible to nearby requests</p>
            </div>
          </div>
          <button 
            onClick={() => setIsAvailable(!isAvailable)}
            className="transition-all active:scale-90"
          >
            {isAvailable ? (
              <ToggleRight className="w-10 h-10 text-accent" />
            ) : (
              <ToggleLeft className="w-10 h-10 text-slate-300" />
            )}
          </button>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/5 overflow-hidden">
          {menuItems.map((item, index) => (
            <button 
              key={index}
              className={`w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors ${index !== menuItems.length - 1 ? 'border-b border-secondary/5' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <span className="font-bold text-secondary text-sm">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-secondary/20" />
            </button>
          ))}
        </div>

        {/* Donation History */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg">Donation History</h3>
            <button className="text-primary text-sm font-bold">View All</button>
          </div>
          <div className="space-y-3">
            {donationHistory.map((history) => (
              <div 
                key={history.id}
                className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-secondary/5"
              >
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-secondary/40" />
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-secondary text-sm">{history.location}</p>
                  <p className="text-[10px] text-secondary/40 font-medium">{history.date}</p>
                </div>
                <span className="text-[10px] font-bold text-accent bg-accent/10 px-2 py-1 rounded-md">
                  {history.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button className="w-full p-4 flex items-center justify-center gap-2 text-primary font-bold bg-primary/5 rounded-2xl hover:bg-primary/10 transition-colors">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
