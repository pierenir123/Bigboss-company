
import React, { useState } from 'react';
import { User, Transaction } from '../types';
import { 
  X, 
  History, 
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  AlertCircle,
  Copy,
  CreditCard,
  Smartphone,
  Hash,
  Send,
  Coins,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';

interface DashboardProps {
  user: User;
  transactions: Transaction[];
  onWithdrawProfit: () => void;
  onWithdrawReferral: () => void;
  onWithdrawBalance: (amount: number, phone: string) => void;
  onDepositRequest: (amount: number, payer: string, ref?: string) => void;
  onUpdateProfile: (data: Partial<User>) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  transactions,
  onWithdrawProfit, 
  onWithdrawReferral, 
  onWithdrawBalance,
  onDepositRequest,
  onUpdateProfile
}) => {
  const [tab, setTab] = useState<'overview' | 'history'>('overview');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showConfirmWithdraw, setShowConfirmWithdraw] = useState(false);
  
  const [depositAmount, setDepositAmount] = useState(10000);
  const [depositPhone, setDepositPhone] = useState(user.phoneNumber);
  const [depositRef, setDepositRef] = useState('');
  
  const [withdrawPhone, setWithdrawPhone] = useState(user.phoneNumber);
  const [selectedNetwork, setSelectedNetwork] = useState<'MTN' | 'AIRTEL'>('MTN');

  const pendingTxCount = transactions.filter(t => t.status === 'pending').length;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Nimero ${text} yakopewe!`);
  };

  const handleFinalWithdrawal = () => {
    onWithdrawBalance(user.balance, withdrawPhone);
    setShowConfirmWithdraw(false);
    setShowWithdrawModal(false);
  };

  return (
    <div className="animate-in fade-in duration-500 pb-20">
      <div className="flex gap-4 mb-8">
        <button onClick={() => setTab('overview')} className={`flex-1 py-4 rounded-3xl font-black uppercase text-xs tracking-widest transition-all ${tab === 'overview' ? 'bg-white text-[#0b0f1a] shadow-xl' : 'bg-white/5 text-gray-500 hover:text-white'}`}>Overview</button>
        <button onClick={() => setTab('history')} className={`flex-1 py-4 rounded-3xl font-black uppercase text-xs tracking-widest transition-all relative ${tab === 'history' ? 'bg-white text-[#0b0f1a] shadow-xl' : 'bg-white/5 text-gray-500 hover:text-white'}`}>
          History
          {pendingTxCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white border-2 border-[#0b0f1a]">{pendingTxCount}</span>}
        </button>
      </div>

      {tab === 'overview' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-900 p-10 rounded-[3.5rem] shadow-2xl border border-white/10 flex flex-col justify-between">
              <div>
                <p className="text-emerald-100/60 text-[10px] font-black uppercase tracking-widest mb-4">Total Balance</p>
                <h3 className="text-6xl font-black text-white tracking-tighter italic">{user.balance.toLocaleString()} <span className="text-lg">RWF</span></h3>
              </div>
              <div className="flex gap-3 mt-10">
                <button onClick={() => setShowDepositModal(true)} className="flex-1 bg-white text-[#0b0f1a] py-5 rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95 transition-all">Deposit</button>
                <button 
                  onClick={() => setShowWithdrawModal(true)} 
                  className="flex-1 bg-black/30 text-white py-5 rounded-[2rem] font-black uppercase text-xs border border-white/10 active:scale-95 transition-all"
                >
                  Withdraw
                </button>
              </div>
            </div>

            <div className="bg-[#111827] border border-gray-800 p-10 rounded-[3.5rem] shadow-2xl flex flex-col justify-between">
              <div>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-4">Total Earnings</p>
                <h3 className="text-6xl font-black text-yellow-500 tracking-tighter italic">{user.totalProfit.toLocaleString()} <span className="text-lg text-gray-500">RWF</span></h3>
                <p className="text-gray-600 text-[10px] font-black uppercase mt-2">Daily Income: {user.dailyProfit.toLocaleString()} RWF</p>
              </div>
              <div className="mt-10">
                 <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 transition-all" style={{ width: `${Math.min(100, (user.totalProfit / (user.invest || 1) * 100))}%` }}></div>
                 </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Investment', val: user.invest, icon: Wallet, color: 'text-blue-500' },
              { label: 'Referral', val: user.referralEarnings, icon: Coins, color: 'text-emerald-500' },
              { label: 'Days Active', val: user.daysRemaining, icon: Calendar, color: 'text-purple-500' },
              { label: 'Assets Bought', val: user.productsBought, icon: History, color: 'text-white' }
            ].map((stat, i) => (
              <div key={i} className="bg-[#111827] border border-gray-800 p-8 rounded-[2.5rem] shadow-xl group hover:border-yellow-500/30 transition-all">
                <stat.icon className={`w-6 h-6 ${stat.color} mb-4`} />
                <p className="text-gray-500 text-[8px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-white italic">{stat.val.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-4 animate-in slide-in-from-right-10 duration-500">
          {transactions.length > 0 ? (
            transactions.map(tx => (
              <div key={tx.id} className="bg-[#111827] border border-gray-800 p-6 rounded-3xl flex items-center justify-between group hover:bg-white/5 transition-all">
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    tx.type === 'deposit' ? 'bg-blue-500/10 text-blue-500' : 
                    tx.type === 'withdrawal' ? 'bg-red-500/10 text-red-500' :
                    'bg-emerald-500/10 text-emerald-500'
                  }`}>
                    {tx.type === 'deposit' ? <ArrowDownLeft /> : <ArrowUpRight />}
                  </div>
                  <div>
                    <p className="text-white font-black text-sm uppercase tracking-tighter">{tx.details}</p>
                    <p className="text-gray-600 text-[10px] font-mono">{tx.id} • {new Date(tx.timestamp).toLocaleString()}</p>
                    {tx.referenceId && <p className="text-yellow-500 text-[9px] font-black uppercase mt-1">Ref: {tx.referenceId}</p>}
                    {tx.payerPhone && tx.type === 'withdrawal' && <p className="text-red-500 text-[9px] font-black uppercase mt-1">To: {tx.payerPhone}</p>}
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xl font-black ${tx.type === 'withdrawal' || tx.type === 'purchase' ? 'text-white' : 'text-emerald-500'}`}>
                    {tx.type === 'withdrawal' || tx.type === 'purchase' ? '-' : '+'}{tx.amount.toLocaleString()}
                  </p>
                  <span className={`text-[8px] font-black uppercase px-3 py-1 rounded-full border ${
                    tx.status === 'completed' ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5' :
                    tx.status === 'pending' ? 'border-yellow-500/30 text-yellow-500 bg-yellow-500/5 animate-pulse' :
                    'border-red-500/30 text-red-500 bg-red-500/5'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-500 font-black uppercase text-xs tracking-[0.4em]">Nta makuru ahari</div>
          )}
        </div>
      )}

      {showDepositModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowDepositModal(false)}></div>
          <div className="relative bg-[#0b0f1a] border border-gray-800 w-full max-w-lg rounded-[3.5rem] p-8 md:p-10 shadow-2xl animate-in zoom-in-95 overflow-y-auto max-h-[90vh]">
             <button onClick={() => setShowDepositModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"><X /></button>
             
             <h4 className="text-3xl font-black text-white mb-4 uppercase italic tracking-tighter">Kubitsa Amafaranga</h4>
             
             <div className="space-y-6">
                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedNetwork('MTN')}
                    className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedNetwork === 'MTN' ? 'border-yellow-500 bg-yellow-500/10' : 'border-gray-800 bg-black/20'}`}
                  >
                    <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center font-black text-black text-xs">MTN</div>
                    <span className="text-[10px] font-black uppercase text-white">MTN Mobile Money</span>
                  </button>
                  <button 
                    onClick={() => setSelectedNetwork('AIRTEL')}
                    className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedNetwork === 'AIRTEL' ? 'border-red-600 bg-red-600/10' : 'border-gray-800 bg-black/20'}`}
                  >
                    <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center font-black text-white text-xs">AIR</div>
                    <span className="text-[10px] font-black uppercase text-white">Airtel Money</span>
                  </button>
                </div>

                <div className="bg-[#111827] border border-white/5 p-6 rounded-[2rem] space-y-4">
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest text-center">Admin Number ({selectedNetwork})</p>
                  
                  <div className="flex items-center justify-between bg-black/40 p-5 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-4">
                      <Smartphone className={`w-6 h-6 ${selectedNetwork === 'MTN' ? 'text-yellow-500' : 'text-red-500'}`} />
                      <span className="font-mono font-black text-white text-2xl">
                        {selectedNetwork === 'MTN' ? '0790397631' : '0729894557'}
                      </span>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(selectedNetwork === 'MTN' ? '0790397631' : '0729894557')} 
                      className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <Copy size={20} className="text-gray-400" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-gray-500 font-black uppercase ml-4 mb-2 block">Umubare (RWF)</label>
                    <input type="number" value={depositAmount} onChange={e => setDepositAmount(Number(e.target.value))} className="w-full bg-[#111827] border-2 border-gray-800 rounded-3xl p-5 text-white font-black text-2xl text-center focus:border-yellow-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 font-black uppercase ml-4 mb-2 block">Nimero yawe</label>
                    <input type="tel" value={depositPhone} onChange={e => setDepositPhone(e.target.value)} className="w-full bg-[#111827] border-2 border-gray-800 rounded-3xl p-5 text-white font-bold text-center text-xl focus:border-yellow-500 outline-none" />
                  </div>
                </div>
                
                <div className="bg-yellow-500/5 p-6 rounded-[2rem] border border-yellow-500/20">
                  <label className="text-[10px] text-yellow-500 font-black uppercase ml-2 mb-2 block flex items-center gap-2">
                    <Hash size={12} /> Transaction ID / Message Reference
                  </label>
                  <input 
                    type="text" 
                    placeholder="Urugero: 2459812403" 
                    value={depositRef} 
                    onChange={e => setDepositRef(e.target.value)} 
                    className="w-full bg-black/40 border-2 border-yellow-500/20 rounded-2xl p-5 text-white font-mono text-center text-xl focus:border-yellow-500 outline-none placeholder:text-gray-800" 
                  />
                  <p className="text-[8px] text-gray-500 mt-3 text-center uppercase font-black">Shyiramo Reference ID yanditse kuri SMS yo kubitsa yakugezeho.</p>
                </div>

                <button 
                  onClick={() => { 
                    if(!depositRef) { alert("Banza ushyiremo Transaction ID."); return; }
                    onDepositRequest(depositAmount, depositPhone, depositRef); 
                    setShowDepositModal(false); 
                    setDepositRef('');
                  }}
                  className="w-full bg-yellow-500 text-[#0b0f1a] font-black py-6 rounded-[2rem] shadow-xl uppercase tracking-widest text-lg hover:bg-yellow-400 active:scale-95 transition-all"
                >
                  Submit Deposit Proof
                </button>
             </div>
          </div>
        </div>
      )}

      {showWithdrawModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowWithdrawModal(false)}></div>
          <div className="relative bg-[#0b0f1a] border border-gray-800 w-full max-w-lg rounded-[3.5rem] p-8 md:p-10 shadow-2xl animate-in zoom-in-95 overflow-y-auto max-h-[90vh]">
             <button onClick={() => setShowWithdrawModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"><X /></button>
             
             <h4 className="text-3xl font-black text-white mb-6 uppercase italic tracking-tighter">Gusaba Kubikuza</h4>
             
             <div className="space-y-8">
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-[2.5rem] text-center">
                  <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Icyitonderwa: Ubikuza amafaranga yose ari kuri balance yawe.</p>
                  <h3 className="text-5xl font-black text-white tracking-tighter italic">{user.balance.toLocaleString()} <span className="text-sm">RWF</span></h3>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="text-[10px] text-gray-500 font-black uppercase ml-4 mb-2 block">Umubare urabikuza (RWF)</label>
                    <div className="flex items-center bg-[#111827] border-2 border-gray-800 rounded-3xl p-5">
                      <CreditCard className="text-gray-500 mr-4" />
                      <input 
                        type="number" 
                        value={user.balance} 
                        readOnly
                        className="bg-transparent border-none outline-none text-white font-black text-2xl w-full" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-black uppercase ml-4 mb-2 block">Nimero yo kubikuzaho (Mobile Money)</label>
                    <div className="flex items-center bg-[#111827] border-2 border-gray-800 rounded-3xl p-5 focus-within:border-yellow-500 transition-all">
                      <Smartphone className="text-gray-500 mr-4" />
                      <input 
                        type="tel" 
                        value={withdrawPhone} 
                        onChange={e => setWithdrawPhone(e.target.value)} 
                        className="bg-transparent border-none outline-none text-white font-bold text-xl w-full" 
                        placeholder="07xxxxxxxx"
                      />
                    </div>
                  </div>
                </div>

                {user.balance < 2000 ? (
                  <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-3xl flex items-center gap-4 text-red-500">
                    <AlertCircle className="w-8 h-8 flex-shrink-0" />
                    <p className="text-[10px] font-bold uppercase leading-relaxed">Balance yawe iri munsi ya 2,000 RWF. Ntabwo wemerewe kubikuza.</p>
                  </div>
                ) : (
                  <button 
                    onClick={() => setShowConfirmWithdraw(true)}
                    className="w-full bg-white text-[#0b0f1a] font-black py-6 rounded-[2rem] shadow-xl uppercase tracking-widest text-lg hover:bg-gray-200 active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    Emeza Kubikuza (All) <Send size={20} />
                  </button>
                )}
             </div>
          </div>
        </div>
      )}

      {/* Final Withdrawal Confirmation Modal */}
      {showConfirmWithdraw && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-300"></div>
          <div className="relative bg-[#111827] border-2 border-yellow-500/30 w-full max-w-md rounded-[3rem] p-10 shadow-[0_0_100px_rgba(234,179,8,0.2)] animate-in zoom-in-95 duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6 border-2 border-yellow-500/20">
                <ShieldAlert className="w-12 h-12 text-yellow-500 animate-pulse" />
              </div>
              <h4 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tighter">Emeza Kubikuza</h4>
              <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-8">Ese wizeye neza ko ushaka kubikuza amafaranga yose?</p>
              
              <div className="w-full bg-black/40 border border-white/5 rounded-3xl p-6 mb-10 space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[10px] text-gray-600 font-black uppercase">Umubare</span>
                  <span className="text-xl font-black text-emerald-500 italic">{user.balance.toLocaleString()} RWF</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-600 font-black uppercase">Terefone</span>
                  <span className="text-xl font-black text-white italic">{withdrawPhone}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full">
                <button 
                  onClick={() => setShowConfirmWithdraw(false)}
                  className="py-5 rounded-2xl bg-white/5 border border-white/10 text-gray-400 font-black uppercase text-[10px] tracking-widest hover:text-white transition-all"
                >
                  Hagarika
                </button>
                <button 
                  onClick={handleFinalWithdrawal}
                  className="py-5 rounded-2xl bg-yellow-500 text-[#0b0f1a] font-black uppercase text-[10px] tracking-widest hover:bg-yellow-400 shadow-xl shadow-yellow-500/10 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} /> Emeza Ubikuze
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
