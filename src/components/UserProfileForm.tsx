import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Save } from 'lucide-react';
import { UserProfile } from '../lib/gemini';
import { REGION_OPTIONS, EXPERIENCE_OPTIONS, TIMEFRAME_OPTIONS } from '../utils/actionPlanTemplates';

interface UserProfileFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
  isLoading?: boolean;
}

export function UserProfileForm({ isOpen, onClose, onSave, isLoading }: UserProfileFormProps) {
  const [profile, setProfile] = useState<UserProfile>({
    region: 'Auckland',
    budget: 1000,
    timeframe: '30-days',
    experienceLevel: 'Beginner',
    industry: '',
  });

  const handleSubmit = () => {
    onSave(profile);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-pop-yellow/20 backdrop-blur-md"
      style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '10px 10px' }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotate: -1 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.9, opacity: 0, rotate: 1 }}
        className="bg-white border-8 border-ink w-full max-w-lg p-8 md:p-10 flex flex-col gap-6 shadow-[24px_24px_0px_0px_rgba(0,0,0,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start border-b-6 border-ink pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-black uppercase bg-pop-yellow text-ink px-3 py-1 w-fit rotate-[-1deg]">USER_CONTEXT</span>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter">Your Profile</h2>
          </div>
          <button
            onClick={onClose}
            className="bg-pop-yellow p-1 border-4 border-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            <X className="w-8 h-8 text-ink" />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {/* Region */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase opacity-60 tracking-widest">Region</label>
            <select
              value={profile.region || ''}
              onChange={(e) => setProfile({ ...profile, region: e.target.value as any })}
              className="bg-white border-4 border-ink p-3 outline-none focus:bg-pop-yellow/5 transition-all text-[11px] font-black uppercase"
            >
              {REGION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase opacity-60 tracking-widest">Budget (NZD)</label>
            <input
              type="number"
              value={profile.budget || 0}
              onChange={(e) => setProfile({ ...profile, budget: parseInt(e.target.value) })}
              className="bg-white border-4 border-ink p-3 outline-none focus:bg-pop-yellow/5 transition-all text-[11px] font-black uppercase"
              min="0"
            />
          </div>

          {/* Timeframe */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase opacity-60 tracking-widest">Timeframe</label>
            <select
              value={profile.timeframe || ''}
              onChange={(e) => setProfile({ ...profile, timeframe: e.target.value as any })}
              className="bg-white border-4 border-ink p-3 outline-none focus:bg-pop-yellow/5 transition-all text-[11px] font-black uppercase"
            >
              {TIMEFRAME_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Experience Level */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase opacity-60 tracking-widest">Experience Level</label>
            <select
              value={profile.experienceLevel || ''}
              onChange={(e) => setProfile({ ...profile, experienceLevel: e.target.value as any })}
              className="bg-white border-4 border-ink p-3 outline-none focus:bg-pop-yellow/5 transition-all text-[11px] font-black uppercase"
            >
              {EXPERIENCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Industry */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase opacity-60 tracking-widest">Current Industry (Optional)</label>
            <input
              type="text"
              value={profile.industry || ''}
              onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
              placeholder="E.G. MARKETING, TECH, FINANCE"
              className="bg-white border-4 border-ink p-3 outline-none focus:bg-pop-yellow/5 transition-all text-[11px] font-black uppercase"
            />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full py-5 bg-pop-yellow text-ink font-black uppercase text-[11px] tracking-[0.2em] border-4 border-ink shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] active:translate-y-1 active:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          SAVE_PROFILE
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
