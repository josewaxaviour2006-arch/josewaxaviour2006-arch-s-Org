import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Calendar, 
  ShieldCheck,
  Droplets,
  Share2
} from 'lucide-react';
import { motion } from 'motion/react';

interface DonorDetailsProps {
  onBack: () => void;
  onRequest: () => void;
}

export default function DonorDetailsScreen({ onBack, onRequest }: DonorDetailsProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header Image/Cover */}
      <div className="relative h-64 bg-secondary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>
        <button 
          onClick={onBack}
          className="absolute top-12 left-6 p-2 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white/30 transition-all"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button className="absolute top-12 right-6 p-2 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white/30 transition-all">
          <Share2 className="w-6 h-6" />
        </button>
        
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-slate-200">
            <img 
              src="https://picsum.photos/seed/donor1/300/300" 
              alt="Donor" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-2 right-2 w-6 h-6 bg-accent rounded-full border-4 border-white"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow px-6 pt-16 pb-8 overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl mb-1">John Doe</h1>
          <div className="flex items-center justify-center gap-2 text-secondary/40 text-sm">
            <MapPin className="w-4 h-4" />
            <span>Central Park, New York</span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-background p-4 rounded-3xl text-center">
            <p className="text-primary font-bold text-xl">O+</p>
            <p className="text-[10px] text-secondary/40 font-bold uppercase tracking-wider">Blood Type</p>
          </div>
          <div className="bg-background p-4 rounded-3xl text-center">
            <p className="text-secondary font-bold text-xl">12</p>
            <p className="text-[10px] text-secondary/40 font-bold uppercase tracking-wider">Donated</p>
          </div>
          <div className="bg-background p-4 rounded-3xl text-center">
            <p className="text-secondary font-bold text-xl">4.8</p>
            <p className="text-[10px] text-secondary/40 font-bold uppercase tracking-wider">Rating</p>
          </div>
        </div>

        {/* Info Sections */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Last Donation</h4>
              <p className="text-xs text-secondary/60">January 15, 2026 (3 months ago)</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Verified Donor</h4>
              <p className="text-xs text-secondary/60">Identity and health records verified by BloodConnect</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 bg-background text-secondary font-bold py-4 rounded-2xl hover:bg-secondary/5 transition-all">
            <MessageSquare className="w-5 h-5" />
            Message
          </button>
          <button className="flex items-center justify-center gap-2 bg-secondary text-white font-bold py-4 rounded-2xl hover:bg-secondary/90 transition-all">
            <Phone className="w-5 h-5" />
            Call Now
          </button>
        </div>

        <button 
          onClick={onRequest}
          className="w-full mt-4 bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all"
        >
          <Droplets className="w-5 h-5" />
          Request Blood
        </button>
      </div>
    </div>
  );
}
