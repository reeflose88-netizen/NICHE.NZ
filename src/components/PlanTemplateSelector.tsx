import React from 'react';
import { motion } from 'motion/react';
import { Zap, Cpu, Rocket, TrendingUp, X } from 'lucide-react';
import { TEMPLATE_CATALOG } from '../utils/actionPlanTemplates';

interface PlanTemplateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (template: 'investor-ready' | 'solo-operator' | 'bootstrap-focused' | 'scale-ready') => void;
  isLoading?: boolean;
}

export function PlanTemplateSelector({ isOpen, onClose, onSelect, isLoading }: PlanTemplateSelectorProps) {
  if (!isOpen) return null;

  const templates = Object.entries(TEMPLATE_CATALOG) as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-pop-cyan/20 backdrop-blur-md"
      style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '10px 10px' }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.9, opacity: 0, rotate: 2 }}
        className="bg-white border-8 border-ink w-full max-w-4xl p-8 md:p-12 flex flex-col gap-8 shadow-[40px_40px_0px_0px_rgba(0,0,0,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start border-b-6 border-ink pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-black uppercase bg-pop-pink text-white px-3 py-1 w-fit rotate-1">ACTION_PLAN_MODE_SELECT</span>
            <h2 className="text-5xl font-black uppercase italic tracking-tighter">Plan Templates</h2>
          </div>
          <button
            onClick={onClose}
            className="bg-pop-pink p-2 border-4 border-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            <X className="w-8 h-8 text-white" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map(([key, data]) => {
            const icons: Record<string, React.ElementType> = {
              'investor-ready': Zap,
              'solo-operator': Cpu,
              'bootstrap-focused': Rocket,
              'scale-ready': TrendingUp,
            };
            const Icon = icons[key];

            return (
              <motion.button
                key={key}
                whileHover={{ scale: 1.02, translateY: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(key)}
                disabled={isLoading}
                className="p-6 border-4 border-ink bg-white hover:bg-pop-yellow/10 transition-all flex flex-col gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-8 h-8 text-active group-hover:scale-110 transition-transform" />
                  <div className="text-[10px] font-black uppercase opacity-40 group-hover:opacity-100 transition-opacity tracking-widest">MODE</div>
                </div>
                <h3 className="text-2xl font-black uppercase italic leading-none text-left">{data.label}</h3>
                <p className="text-[10px] font-mono leading-tight opacity-60 italic text-left uppercase">{data.description}</p>
                <div className="mt-4 pt-4 border-t-2 border-ink/10 text-[9px] font-black uppercase opacity-40 tracking-widest">{data.icon} Select Template</div>
              </motion.button>
            );
          })}
        </div>

        <div className="p-6 bg-active/5 border-l-8 border-active italic font-black uppercase text-[10px] leading-tight">
          💡 TIP: Select a template optimized for your business model. You can customize further after generation.
        </div>
      </motion.div>
    </motion.div>
  );
}
