
import React from 'react';
import { UsersMap, User } from '../types';
import { Trophy, Medal, Star } from 'lucide-react';

interface LeaderboardProps {
  users: UsersMap;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ users }) => {
  const sortedByRef = (Object.values(users) as User[])
    .sort((a, b) => b.referralEarnings - a.referralEarnings)
    .filter(u => u.referralEarnings > 0);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">Leaderboard</h2>
        <p className="text-gray-500 max-w-md mx-auto">See the top earners benefiting from our 3-tier referral network.</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-3xl overflow-hidden max-w-3xl mx-auto shadow-2xl shadow-yellow-500/5">
        <div className="grid grid-cols-4 bg-[#1e293b] p-4 text-xs font-black uppercase tracking-widest text-gray-400">
          <div className="col-span-1 pl-4">Rank</div>
          <div className="col-span-2">Name / Code</div>
          <div className="col-span-1 text-right pr-4">Earnings</div>
        </div>
        
        <div className="divide-y divide-gray-800">
          {sortedByRef.length > 0 ? (
            sortedByRef.map((user, index) => (
              <div 
                key={user.rcode} 
                className={`grid grid-cols-4 p-6 items-center hover:bg-white/5 transition-colors ${index === 0 ? 'bg-yellow-500/5' : ''}`}
              >
                <div className="col-span-1 flex items-center gap-4 pl-2 font-black text-xl italic">
                  {index === 0 && <Medal className="text-yellow-500 w-6 h-6" />}
                  {index === 1 && <Medal className="text-gray-400 w-6 h-6" />}
                  {index === 2 && <Medal className="text-amber-700 w-6 h-6" />}
                  {index > 2 && <span className="text-gray-600 pl-2">#{index + 1}</span>}
                </div>
                <div className="col-span-2 font-bold text-lg flex items-center gap-2">
                  <span className="text-white">{user.rcode}</span>
                  {index === 0 && <Star className="fill-yellow-500 text-yellow-500 w-4 h-4" />}
                </div>
                <div className="col-span-1 text-right pr-4">
                  <p className="text-yellow-500 font-black text-lg">{user.referralEarnings.toLocaleString()} <span className="text-[10px] text-gray-500">RWF</span></p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center text-gray-600 italic">
              No referral earnings recorded yet. Invite friends to start climbing!
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-xs text-gray-500 uppercase font-black tracking-[0.2em] mb-4">How to climb the ranks?</p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-[#111827] border border-gray-800 px-6 py-3 rounded-2xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <span className="text-sm font-bold text-gray-300">Invite direct friends</span>
          </div>
          <div className="bg-[#111827] border border-gray-800 px-6 py-3 rounded-2xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <span className="text-sm font-bold text-gray-300">Support your referrals to grow</span>
          </div>
          <div className="bg-[#111827] border border-gray-800 px-6 py-3 rounded-2xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <span className="text-sm font-bold text-gray-300">Reinvest your profits</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
