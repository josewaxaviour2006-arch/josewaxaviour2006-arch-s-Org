import React from 'react';
import { 
  Search, 
  Plus, 
  Droplets, 
  Users, 
  Activity, 
  MapPin, 
  Bell,
  Home,
  User,
  Heart
} from 'lucide-react';
import { motion } from 'motion/react';

export default function HomeScreen() {
  const stats = [
    { label: 'Donors Nearby', value: '124', icon: Users, color: 'bg-blue-500' },
    { label: 'Lives Saved', value: '850', icon: Heart, color: 'bg-primary' },
  ];

  const recentActivity = [
    { id: 1, type: 'Emergency', bloodType: 'O+', location: 'City Hospital', time: '2 mins ago' },
    { id: 2, type: 'Request', bloodType: 'A-', location: 'Grace Clinic', time: '15 mins ago' },
    { id: 3, type: 'Donation', bloodType: 'B+', location: 'Blood Bank', time: '1 hour ago' },
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex justify-between items-center bg-white">
        <div>
          <p className="text-secondary/60 text-sm font-medium">Hello, Alex!</p>
          <h1 className="text-2xl">Find a Donor</h1>
        </div>
        <button className="relative p-2 bg-background rounded-xl">
          <Bell className="w-6 h-6 text-secondary" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
        </button>
      </div>

      <div className="flex-grow overflow-y-auto px-6 space-y-6 pb-24">
        {/* Quick Search Bar */}
        <div className="relative mt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40" />
          <input 
            type="text" 
            placeholder="Search blood group..." 
            className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-primary/10 transition-all"
          />
        </div>

        {/* Quick Request Card */}
        <motion.div 
          whileTap={{ scale: 0.98 }}
          className="bg-primary rounded-3xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-xl mb-1">Emergency Request</h3>
            <p className="text-white/80 text-sm mb-4">Need blood urgently? Create a request now.</p>
            <button className="bg-white text-primary px-6 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Request Now
            </button>
          </div>
          <Droplets className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-4 rounded-3xl shadow-sm border border-secondary/5"
            >
              <div className={`${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon className="text-white w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-secondary">{stat.value}</p>
              <p className="text-xs text-secondary/60 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg">Recent Activity</h3>
            <button className="text-primary text-sm font-bold">See All</button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-secondary/5"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  activity.type === 'Emergency' ? 'bg-primary/10 text-primary' : 
                  activity.type === 'Donation' ? 'bg-accent/10 text-accent' : 'bg-blue-100 text-blue-600'
                }`}>
                  <span className="font-bold text-lg">{activity.bloodType}</span>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between">
                    <p className="font-bold text-secondary text-sm">{activity.type}</p>
                    <p className="text-[10px] text-secondary/40">{activity.time}</p>
                  </div>
                  <div className="flex items-center gap-1 text-secondary/60">
                    <MapPin className="w-3 h-3" />
                    <p className="text-xs">{activity.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
