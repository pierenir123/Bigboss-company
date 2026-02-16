
import React, { useState } from 'react';
import { Transaction, UsersMap, User as UserType } from '../types';
import { 
  Check, 
  X, 
  Shield, 
  Search, 
  User, 
  CreditCard, 
  ArrowDownCircle, 
  ArrowUpCircle,
  Users as UsersIcon,
  Activity,
  DollarSign,
  Smartphone,
  Hash,
  Wallet
} from 'lucide-react';

interface AdminPanelProps {
  transactions: Transaction[];
  users: UsersMap;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ transactions, users, onApprove, onReject }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'users'>('requests');
  const [search, setSearch] = useState('');
  
  const pendingTransactions = transactions.filter(t => t.status === 'pending');
  const allUsers = Object.values(users) as UserType[];
  const totalVolume = transactions.filter(t => t.status === 'completed').reduce((acc, t) => acc + t.amount, 0);

  const filteredTransactions = pendingTransactions.filter(tx => 
    tx.userId.includes(search) || 
    (tx.referenceId && tx.referenceId.includes(search)) ||
    (tx.payerPhone && tx.payerPhone.includes(search)) ||
    tx.id.includes(search)
  );

  const filteredUsers = allUsers.filter(u => 
    u.phoneNumber.includes(search) || 
    u.rcode.includes(search)
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-yellow-500 p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-between border-2 border-yellow-400">
          <p className="text-[#0b0f1a]/60 text-[10px] font-black uppercase tracking-widest mb-2">Pending</p>
          <h3 className="text-4xl font-black text-[#0b0f1a] tracking-tighter italic">{pendingTransactions.length}</h3>
        </div>
        <div className="bg-emerald-500 p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-between">
          <p className="text-[#0b0f1a]/60 text-[10px] font-black uppercase tracking-widest mb-2">Total Volume</p>
          <h3 className="text-3xl font-black text-[#0b0f1a] tracking-tighter italic">{totalVolume.toLocaleString()} <span className="text-[10px]">RWF</span></h3>
        </div>
        <div className="bg-[#111827] border border-gray-800 p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-between">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Total Users</p>
          <h3 className="text-4xl font-black text-white tracking-tighter italic">{allUsers.length}</h3>
        </div>
        <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-between">
          <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Total Invested</p>
          <h3 className="text-3xl font-black text-white tracking-tighter italic">
            {allUsers.reduce((acc, u) => acc + u.invest, 0).toLocaleString()}
          </h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => setActiveTab('requests')}
          className={`flex-1 py-5 rounded-3xl font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-3 ${activeTab === 'requests' ? 'bg-white text-[#0b0f1a] shadow-xl' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
        >
          <Activity size={16} /> Requests
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`flex-1 py-5 rounded-3xl font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-3 ${activeTab === 'users' ? 'bg-white text-[#0b0f1a] shadow-xl' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
        >
          <UsersIcon size={16} /> Users
        </button>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-[3.5rem] overflow-hidden shadow-2xl">
        {/* Search Bar */}
        <div className="p-8 border-b border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5">
          <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter flex items-center gap-3">
            <Shield className="text-yellow-500" /> {activeTab === 'requests' ? 'Transaction Controls' : 'User Directory'}
          </h2>
          <div className="w-full md:w-auto flex items-center gap-2 bg-black/40 px-6 py-4 rounded-2xl border border-white/5">
            <Search className="w-4 h-4 text-gray-500" />
            <input 
              placeholder={activeTab === 'requests' ? "Search Ref, Phone or User..." : "Search Phone or Code..."} 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-white placeholder:text-gray-700 w-full" 
            />
          </div>
        </div>

        <div className="divide-y divide-gray-800">
          {activeTab === 'requests' ? (
            filteredTransactions.length > 0 ? (
              filteredTransactions.map(tx => (
                <div key={tx.id} className="p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group hover:bg-white/5 transition-all">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      tx.type === 'deposit' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
                    }`}>
                      {tx.type === 'deposit' ? <ArrowDownCircle size={32} /> : <ArrowUpCircle size={32} />}
                    </div>
                    <div>
                      <p className="text-white font-black text-lg uppercase tracking-tighter">{tx.details}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className="text-[10px] bg-white/5 px-2 py-1 rounded-lg text-gray-500 font-bold uppercase tracking-widest">From User: {tx.userId}</span>
                        {tx.type === 'withdrawal' && tx.payerPhone && (
                          <span className="text-[10px] bg-red-500/10 px-2 py-1 rounded-lg text-red-500 font-black uppercase tracking-widest flex items-center gap-1">
                            <Wallet size={10} /> To: {tx.payerPhone}
                          </span>
                        )}
                        {tx.type === 'deposit' && tx.payerPhone && (
                          <span className="text-[10px] bg-blue-500/10 px-2 py-1 rounded-lg text-blue-500 font-black uppercase tracking-widest flex items-center gap-1">
                            <Smartphone size={10} /> From: {tx.payerPhone}
                          </span>
                        )}
                      </div>
                      {tx.referenceId && (
                        <div className="mt-3 bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 rounded-xl flex items-center gap-2">
                          <Hash size={12} className="text-yellow-500" />
                          <p className="text-yellow-500 font-black text-sm uppercase">Reference: {tx.referenceId}</p>
                        </div>
                      )}
                      <p className="text-gray-700 text-[10px] font-mono mt-2">{tx.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between w-full lg:w-auto gap-8">
                    <div className="text-left lg:text-right">
                      <p className="text-3xl font-black text-white italic">{tx.amount.toLocaleString()} <span className="text-xs text-gray-600 font-medium">RWF</span></p>
                      <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Requested {new Date(tx.timestamp).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => onApprove(tx.id)} className="w-16 h-16 bg-emerald-500 text-[#0b0f1a] rounded-[1.5rem] flex items-center justify-center shadow-xl hover:scale-110 active:scale-90 transition-all group/btn">
                        <Check className="w-8 h-8 group-hover/btn:rotate-12" />
                      </button>
                      <button onClick={() => onReject(tx.id)} className="w-16 h-16 bg-red-500 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl hover:scale-110 active:scale-90 transition-all">
                        <X className="w-8 h-8" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-32 text-center">
                <Shield className="w-16 h-16 text-gray-800 mx-auto mb-4 opacity-20" />
                <p className="text-gray-600 font-black uppercase tracking-[0.5em] text-xs italic">Nta busabe buriho ubu</p>
              </div>
            )
          ) : (
            filteredUsers.map(user => (
              <div key={user.phoneNumber} className="p-8 flex items-center justify-between group hover:bg-white/5 transition-all">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-yellow-500 transition-colors border border-white/5">
                    <User size={28} />
                  </div>
                  <div>
                    <p className="text-white font-black text-xl italic">{user.phoneNumber}</p>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[10px] text-yellow-500 font-black uppercase">Code: {user.rcode}</span>
                      {user.referralFrom && <span className="text-[10px] text-gray-600 font-black uppercase">Invited By: {user.referralFrom}</span>}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                   <div className="flex items-center gap-2 justify-end text-emerald-500">
                      <DollarSign size={14} />
                      <p className="text-2xl font-black italic">{user.balance.toLocaleString()}</p>
                   </div>
                   <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest mt-1">Invested: {user.invest.toLocaleString()} RWF</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-gray-600 text-[8px] font-black uppercase tracking-[0.3em]">BigBoss Secure Administration Protocol v5.0</p>
      </div>
    </div>
  );
};

export default AdminPanel;
