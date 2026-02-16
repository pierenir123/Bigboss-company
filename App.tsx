
import React, { useState, useEffect } from 'react';
import { User, UsersMap, Plan, Transaction, TransactionStatus } from './types';
import { 
  PLANS, 
  INITIAL_USERS, 
  SIMULATION_DAY_DURATION_MS, 
  WELCOME_BONUS, 
  CHECKIN_BONUS, 
  WITHDRAWAL_FEE_PERCENT 
} from './constants';
import PlanCard from './components/PlanCard';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import AdminPanel from './components/AdminPanel';
import { 
  Trophy, 
  LayoutDashboard, 
  LogOut, 
  Users, 
  Car, 
  ShieldCheck,
  Settings,
  Bell,
  X
} from 'lucide-react';

const App: React.FC = () => {
  const [users, setUsers] = useState<UsersMap>(INITIAL_USERS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [view, setView] = useState<'home' | 'dashboard' | 'team' | 'leaderboard' | 'admin'>('home');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [detectedRefCode, setDetectedRefCode] = useState<string | null>(null);

  const [notif, setNotif] = useState<{ msg: string; type: 'success' | 'error' | 'info' } | null>(null);

  const currentUser = currentUserId ? users[currentUserId] : null;

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref) {
      setDetectedRefCode(ref.toUpperCase());
      setAuthMode('register');
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setUsers(prevUsers => {
        const nextUsers = { ...prevUsers };
        let changed = false;
        Object.keys(nextUsers).forEach(code => {
          const u = nextUsers[code];
          if (u.daysRemaining > 0 && u.dailyProfit > 0) {
            nextUsers[code] = {
              ...u,
              daysRemaining: u.daysRemaining - 1,
              balance: u.balance + u.dailyProfit, // Profit goes directly to balance
              totalProfit: u.totalProfit + u.dailyProfit // Track total earned historically
            };
            changed = true;
          }
        });
        return changed ? nextUsers : prevUsers;
      });
    }, SIMULATION_DAY_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const showNotification = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 4000);
  };

  const addTransaction = (tx: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `TX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      timestamp: Date.now()
    };
    setTransactions(prev => [newTx, ...prev]);
    return newTx;
  };

  const handleRegister = () => {
    if (!phone || phone.length < 10) {
      showNotification("Nimero ya telefone ntabwo yuzuye.", 'error');
      return;
    }
    if (password.length !== 5) {
      showNotification("Umubare w'ibanga ugomba kuba imibare 5.", 'error');
      return;
    }

    // AUTO-LOGIN LOGIC: Check if user already exists
    if (users[phone]) {
      if (users[phone].password === password) {
        setCurrentUserId(phone);
        setView('dashboard');
        showNotification("Wari usanzwe ufite konti, winjijwe neza!", "success");
      } else {
        showNotification("Iyi nimero isanzwe ifite konti. Injira ubu hano.", 'info');
        setAuthMode('login');
        setConfirmPassword('');
      }
      return;
    }

    if (password !== confirmPassword) {
      showNotification("Imibare y'ibanga ntihuye.", 'error');
      return;
    }

    const newUser: User = {
      rcode: `BB${Math.floor(1000 + Math.random() * 8999)}`,
      phoneNumber: phone,
      password: password,
      balance: WELCOME_BONUS,
      invest: 0,
      dailyProfit: 0,
      totalProfit: 0,
      daysRemaining: 0,
      referralEarnings: 0,
      mtn: '0790397631',
      airtel: '0729894557',
      welcomeBonusClaimed: true,
      productsBought: 0,
      referralFrom: detectedRefCode
    };

    setUsers(prev => ({ ...prev, [phone]: newUser }));
    addTransaction({
      userId: phone,
      type: 'bonus',
      amount: WELCOME_BONUS,
      status: 'completed',
      details: 'Registration Welcome Bonus'
    });

    setCurrentUserId(phone);
    setView('dashboard');
    showNotification(`Kwiyandikisha byagenze neza! Wahise uhawe impano ya ${WELCOME_BONUS} RWF.`, 'success');
  };

  const handleLogin = () => {
    if (users[phone] && users[phone].password === password) {
      setCurrentUserId(phone);
      setView('dashboard');
      showNotification("Winjiye neza! Murakaza neza.", "success");
    } else {
      showNotification("Nimero cyangwa password ntabwo bihuye.", "error");
    }
  };

  const handleDepositRequest = (amount: number, payerPhone: string, referenceId?: string) => {
    if (!currentUserId) return;
    addTransaction({
      userId: currentUserId,
      type: 'deposit',
      amount,
      status: 'pending',
      payerPhone,
      referenceId,
      details: `Deposit via Mobile Money`
    });
    showNotification("Gusaba kubitsa byoherejwe. Tegereza admin abyemeze.", "info");
  };

  const handleWithdrawRequest = (amount: number, destPhone: string, type: 'balance' | 'profit' | 'referral' = 'balance') => {
    if (!currentUserId) return;
    const u = users[currentUserId];
    
    if (u.invest <= 0) {
      showNotification("Kubikuza bisaba kuba ufite Plan ikora.", "error");
      return;
    }
    if (amount < 2000) {
      showNotification("Ntushobora kubikuza munsi ya 2,000 RWF.", "error");
      return;
    }

    addTransaction({
      userId: currentUserId,
      type: 'withdrawal',
      amount: amount,
      status: 'pending',
      payerPhone: destPhone,
      details: `Withdrawal Request (Full Balance)`
    });

    setUsers(prev => {
      const next = { ...prev };
      // Always withdraw all according to user request
      next[currentUserId].balance = 0;
      return next;
    });

    showNotification("Gusaba kubikuza byoherejwe. Bizemezwa mu kanya.", "info");
  };

  const handleApproveTransaction = (txId: string) => {
    const tx = transactions.find(t => t.id === txId);
    if (!tx || tx.status !== 'pending') return;

    setUsers(prev => {
      const next = { ...prev };
      const user = next[tx.userId];
      if (!user) return prev;

      if (tx.type === 'deposit') {
        user.balance += tx.amount;
      } 
      return next;
    });

    setTransactions(prev => prev.map(t => t.id === txId ? { ...t, status: 'completed' } : t));
    showNotification("Transaction yemejwe neza!", "success");
  };

  const handleRejectTransaction = (txId: string) => {
    const tx = transactions.find(t => t.id === txId);
    if (!tx) return;

    if (tx.type === 'withdrawal' && tx.status === 'pending') {
      setUsers(prev => {
        const next = { ...prev };
        if (next[tx.userId]) next[tx.userId].balance += tx.amount;
        return next;
      });
    }

    setTransactions(prev => prev.map(t => t.id === txId ? { ...t, status: 'rejected' } : t));
    showNotification("Transaction yanzwe.", "error");
  };

  const buyPlan = (plan: Plan) => {
    if (!currentUserId) return;
    const u = users[currentUserId];
    if (u.balance < plan.amount) {
      showNotification(`Balance ntihagije. Banza ubitse ${plan.amount.toLocaleString()} RWF.`, "error");
      return;
    }

    setUsers(prev => {
      const next = { ...prev };
      const user = next[currentUserId];
      if (!user) return prev;

      user.balance -= plan.amount;
      // ADDITIVE LOGIC: Increase investment and daily profit instead of overwriting
      user.invest += plan.amount;
      user.dailyProfit += plan.dailyProfit;
      // We set duration to the max of current remaining or new plan duration to simplify simulation
      user.daysRemaining = Math.max(user.daysRemaining, plan.duration);
      user.productsBought += 1;

      if (user.referralFrom) {
        const referrer = (Object.values(next) as User[]).find(r => r.rcode === user.referralFrom);
        if (referrer) {
          referrer.referralEarnings += Math.floor(plan.amount * 0.10);
        }
      }
      return next;
    });

    addTransaction({
      userId: currentUserId,
      type: 'purchase',
      amount: plan.amount,
      status: 'completed',
      details: `Purchased ${plan.name}`
    });

    showNotification(`${plan.name} yaguzwe neza!`, "success");
    setView('dashboard');
  };

  if (!currentUserId) {
    return (
      <div className="min-h-screen bg-[#0b0f1a] flex flex-col items-center justify-center p-6 font-sans text-white">
        <div className="w-24 h-24 bg-yellow-500 rounded-[2.5rem] flex items-center justify-center font-black text-[#0b0f1a] text-4xl shadow-[0_0_50px_rgba(234,179,8,0.3)] mb-10 animate-pulse">BB</div>
        <div className="bg-[#111827] border border-gray-800 w-full max-w-md rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600"></div>
          <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter text-center italic">{authMode === 'login' ? 'Injira' : 'Kwiyandikisha'}</h2>
          <div className="space-y-6 mt-8">
            <input type="tel" placeholder="Numero ya Telefone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-[#0b0f1a] border-2 border-gray-800 rounded-3xl px-6 py-5 focus:border-yellow-500 outline-none font-bold text-white transition-all" />
            <input type="password" placeholder="PIN (Imibare 5)" maxLength={5} value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#0b0f1a] border-2 border-gray-800 rounded-3xl px-6 py-5 focus:border-yellow-500 outline-none font-bold text-white transition-all tracking-[0.5em]" />
            {authMode === 'register' && (
              <input type="password" placeholder="Emeza PIN" maxLength={5} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full bg-[#0b0f1a] border-2 border-gray-800 rounded-3xl px-6 py-5 focus:border-yellow-500 outline-none font-bold text-white transition-all tracking-[0.5em]" />
            )}
            <button onClick={authMode === 'login' ? handleLogin : handleRegister} className="w-full bg-yellow-500 text-[#0b0f1a] font-black py-6 rounded-[2rem] shadow-xl uppercase tracking-widest hover:bg-yellow-400 active:scale-95 transition-all text-xl">{authMode === 'login' ? 'Injira' : 'Emeza'}</button>
            <button onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setConfirmPassword(''); }} className="w-full text-gray-500 text-[10px] font-black uppercase hover:text-white transition-colors tracking-widest">
              {authMode === 'login' ? "Ntabwo ufite konti? Fungura hano" : "Ufite konti? Injira hano"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 bg-[#0b0f1a] text-white font-sans selection:bg-yellow-500 selection:text-black">
      <nav className="sticky top-0 z-[60] bg-[#111827]/80 backdrop-blur-2xl border-b border-white/5 px-6 py-5 flex justify-between items-center shadow-2xl">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('home')}>
          <div className="w-11 h-11 bg-yellow-500 rounded-2xl flex items-center justify-center font-black text-[#0b0f1a] shadow-lg group-hover:rotate-12 transition-transform">BB</div>
          <div className="flex flex-col -gap-1">
            <span className="text-yellow-500 font-black tracking-tighter text-2xl uppercase italic leading-none">BIGBOSS</span>
            <span className="text-[8px] text-gray-500 font-black uppercase tracking-[0.3em] leading-none">Investment Protocol</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setView('admin')} className={`p-3 border rounded-2xl transition-colors ${view === 'admin' ? 'bg-yellow-500 text-[#0b0f1a] border-yellow-500' : 'bg-white/5 border-white/5 text-gray-400 hover:text-yellow-500'}`}>
            <Settings className="w-5 h-5" />
          </button>
          <button onClick={() => setCurrentUserId(null)} className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-2 font-black text-[10px] uppercase border border-white/5 bg-white/5 px-5 py-3 rounded-2xl">
            <LogOut className="w-4 h-4" /> Sohoka
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        {view === 'home' && (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <header className="mb-12">
              <h1 className="text-6xl font-black text-white mb-3 uppercase tracking-tighter italic leading-none">Choose <span className="text-yellow-500">Asset</span></h1>
              <p className="text-gray-400 font-medium max-w-lg">Shora mu modoka zigezweho winjize inyungu za buri munsi bidasubirwaho.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PLANS.map((p) => <PlanCard key={p.id} plan={p} onBuy={() => buyPlan(p)} />)}
            </div>
          </div>
        )}

        {view === 'dashboard' && (
          <Dashboard 
            user={currentUser!} 
            transactions={transactions.filter(t => t.userId === currentUserId)}
            onWithdrawProfit={() => handleWithdrawRequest(currentUser!.totalProfit, currentUser!.phoneNumber, 'profit')}
            onWithdrawReferral={() => handleWithdrawRequest(currentUser!.referralEarnings, currentUser!.phoneNumber, 'referral')}
            onWithdrawBalance={(amt, phone) => handleWithdrawRequest(amt, phone, 'balance')}
            onDepositRequest={handleDepositRequest}
            onUpdateProfile={(data) => setUsers(prev => ({ ...prev, [currentUserId]: { ...prev[currentUserId], ...data } }))}
          />
        )}

        {view === 'admin' && (
          <AdminPanel 
            transactions={transactions} 
            users={users}
            onApprove={handleApproveTransaction}
            onReject={handleRejectTransaction}
          />
        )}

        {view === 'team' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 space-y-10 duration-700">
             <header className="mb-8 text-center">
              <h1 className="text-6xl font-black text-white mb-3 uppercase tracking-tighter italic">Team <span className="text-emerald-500">Network</span></h1>
              <p className="text-gray-400 font-medium">Ubu ni bwo buryo bwihuta bwo kuzamura inyungu zawe.</p>
            </header>
            <div className="bg-gradient-to-br from-[#111827] to-[#0b0f1a] border border-white/5 p-12 rounded-[4rem] text-center">
              <p className="text-gray-500 uppercase font-black tracking-widest text-xs mb-4">Your Referral Link</p>
              <div className="bg-black/40 p-6 rounded-[2.5rem] border border-white/5 font-mono text-emerald-500 font-black truncate mb-8">
                {window.location.origin}?ref={currentUser!.rcode}
              </div>
              <div className="grid grid-cols-3 gap-8">
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                  <p className="text-gray-500 text-[10px] font-black uppercase mb-2">Level 1</p>
                  <p className="text-4xl font-black text-emerald-500">20%</p>
                </div>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                  <p className="text-gray-500 text-[10px] font-black uppercase mb-2">Level 2</p>
                  <p className="text-4xl font-black text-white">2%</p>
                </div>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                  <p className="text-gray-500 text-[10px] font-black uppercase mb-2">Level 3</p>
                  <p className="text-4xl font-black text-white">1%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'leaderboard' && <Leaderboard users={users} />}
      </main>

      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#111827]/90 backdrop-blur-3xl border border-white/10 px-12 py-6 rounded-[4rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex items-center gap-16 z-[100]">
        <button onClick={() => setView('home')} className={`transition-all duration-500 hover:scale-150 ${view === 'home' ? 'text-yellow-500 scale-150 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]' : 'text-gray-600'}`}>
          <Car className="w-8 h-8" />
        </button>
        <button onClick={() => setView('team')} className={`transition-all duration-500 hover:scale-150 ${view === 'team' ? 'text-emerald-500 scale-150 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'text-gray-600'}`}>
          <Users className="w-8 h-8" />
        </button>
        <button onClick={() => setView('dashboard')} className={`transition-all duration-500 hover:scale-150 ${view === 'dashboard' ? 'text-blue-500 scale-150 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-gray-600'}`}>
          <LayoutDashboard className="w-8 h-8" />
        </button>
        <button onClick={() => setView('leaderboard')} className={`transition-all duration-500 hover:scale-150 ${view === 'leaderboard' ? 'text-yellow-500 scale-150 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]' : 'text-gray-600'}`}>
          <Trophy className="w-8 h-8" />
        </button>
      </div>

      {notif && (
        <div className={`fixed bottom-36 left-1/2 -translate-x-1/2 px-12 py-6 font-black rounded-full shadow-2xl z-[150] animate-in slide-in-from-bottom-20 flex items-center gap-4 ${
          notif.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-yellow-500 text-[#0b0f1a]'
        }`}>
          {notif.msg}
        </div>
      )}
    </div>
  );
};

export default App;
