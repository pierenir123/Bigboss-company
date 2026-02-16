
import React from 'react';
import { Plan } from '../types';
import { Clock, TrendingUp, Car, ArrowRight, Banknote } from 'lucide-react';

interface PlanCardProps {
  plan: Plan;
  onBuy: () => void;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, onBuy }) => {
  const totalReturn = plan.dailyProfit * plan.duration;

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-[2.5rem] overflow-hidden hover:border-yellow-500/50 transition-all group shadow-2xl relative">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={plan.image} 
          alt="Investment Car" 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent"></div>
        <div className="absolute top-4 right-4 bg-yellow-500 text-[#0b0f1a] px-4 py-2 rounded-2xl font-black text-[10px] flex items-center gap-2 shadow-2xl uppercase tracking-tighter">
          <Car className="w-3 h-3" />
          VIP Asset
        </div>
      </div>
      
      <div className="p-8 -mt-12 relative z-10">
        <div className="bg-[#1e293b] border border-gray-800 rounded-3xl p-6 mb-6 shadow-xl backdrop-blur-md">
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-2">Initial Investment</p>
          <h3 className="text-3xl font-black text-white tracking-tighter italic">
            {plan.amount.toLocaleString()} <span className="text-sm font-medium text-yellow-500 italic">RWF</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-8">
          <div className="flex items-center justify-between p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-[#0b0f1a] shadow-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-black uppercase">Daily Profit</p>
                <p className="font-black text-emerald-400 text-lg">{plan.dailyProfit.toLocaleString()} RWF</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
              <Clock className="w-4 h-4 text-blue-500" />
              <span>Duration: {plan.duration} Days</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
              <Banknote className="w-4 h-4 text-yellow-500" />
              <span>Total: {totalReturn.toLocaleString()} RWF</span>
            </div>
          </div>
        </div>

        <button 
          onClick={onBuy}
          className="w-full bg-yellow-500 text-[#0b0f1a] py-5 rounded-[2rem] font-black hover:bg-yellow-400 transition-all active:scale-95 uppercase shadow-xl shadow-yellow-500/10 flex items-center justify-center gap-3 group"
        >
          Invest Now <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default PlanCard;
