import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RequestBloodProps {
  onBack: () => void;
  onComplete: () => void;
}

export default function RequestBloodScreen({ onBack, onComplete }: RequestBloodProps) {
  const [step, setStep] = useState(1);
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [urgency, setUrgency] = useState('Normal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col h-full bg-white px-6 items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12 }}
          className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="w-12 h-12 text-accent" />
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-secondary mb-2"
        >
          Request Posted!
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-secondary/40 mb-8"
        >
          Your emergency request has been broadcasted to all nearby donors. We'll notify you as soon as someone responds.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          onClick={onBack}
          className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/30"
        >
          Back to Dashboard
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4 border-b border-secondary/5">
        <button onClick={onBack} className="p-2 bg-background rounded-xl">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Request Blood</h1>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-4 flex gap-2">
        {[1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={`h-1.5 flex-grow rounded-full transition-all duration-500 ${
              s <= step ? 'bg-primary' : 'bg-background'
            }`}
          />
        ))}
      </div>

      <div className="flex-grow px-6 py-4 overflow-y-auto">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg mb-4">Select Blood Group</h3>
                <div className="grid grid-cols-4 gap-3">
                  {bloodGroups.map((group) => (
                    <button
                      key={group}
                      onClick={() => setBloodGroup(group)}
                      className={`h-14 rounded-2xl font-bold flex items-center justify-center transition-all ${
                        bloodGroup === group 
                          ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                          : 'bg-background text-secondary/60'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg mb-4">Urgency Level</h3>
                <div className="space-y-3">
                  {['Normal', 'Urgent', 'Emergency'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setUrgency(level)}
                      className={`w-full p-4 rounded-2xl flex items-center justify-between border-2 transition-all ${
                        urgency === level 
                          ? 'border-primary bg-primary/5' 
                          : 'border-background bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          level === 'Emergency' ? 'bg-primary/10 text-primary' : 'bg-background text-secondary/40'
                        }`}>
                          <AlertCircle className="w-5 h-5" />
                        </div>
                        <span className={`font-bold ${urgency === level ? 'text-primary' : 'text-secondary'}`}>{level}</span>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        urgency === level ? 'border-primary bg-primary' : 'border-background'
                      }`}>
                        {urgency === level && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg mb-4">Hospital Details</h3>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-secondary/40 ml-1 uppercase">Hospital Name</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="City General Hospital"
                        className="w-full bg-background border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/20"
                      />
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-secondary/40 ml-1 uppercase">Required Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        className="w-full bg-background border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/20"
                      />
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
            >
              <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-accent" />
              </div>
              <div>
                <h2 className="text-2xl mb-2">Ready to Post?</h2>
                <p className="text-secondary/60">Your request for {bloodGroup} will be visible to nearby donors.</p>
              </div>
              <div className="w-full bg-background p-6 rounded-3xl text-left space-y-3">
                <div className="flex justify-between">
                  <span className="text-secondary/40 text-sm">Blood Group</span>
                  <span className="font-bold text-primary">{bloodGroup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary/40 text-sm">Urgency</span>
                  <span className="font-bold">{urgency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary/40 text-sm">Location</span>
                  <span className="font-bold">City General Hospital</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-secondary/5">
        {step < 3 ? (
          <button 
            onClick={() => setStep(step + 1)}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            Continue
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Posting...
              </>
            ) : (
              'Post Request'
            )}
          </button>
        )}
      </div>
    </div>
  );
}
