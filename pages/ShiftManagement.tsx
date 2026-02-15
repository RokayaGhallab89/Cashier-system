import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { TRANSLATIONS } from '../constants';
import { Clock, DollarSign, ArrowUpCircle, ArrowDownCircle, AlertCircle, History, Lock } from 'lucide-react';

export const ShiftManagementPage = () => {
  const { language, activeShift, shiftHistory, openShift, closeShift, addCashMovement } = useGlobal();
  const t = TRANSLATIONS;

  // Local state for forms
  const [startCashInput, setStartCashInput] = useState('');
  const [endCashInput, setEndCashInput] = useState('');
  const [movementAmount, setMovementAmount] = useState('');
  const [movementReason, setMovementReason] = useState('');
  const [movementType, setMovementType] = useState<'in' | 'out'>('in');
  const [showMovementModal, setShowMovementModal] = useState(false);

  const handleOpenShift = (e: React.FormEvent) => {
    e.preventDefault();
    openShift(parseFloat(startCashInput) || 0);
    setStartCashInput('');
  };

  const handleCloseShift = (e: React.FormEvent) => {
    e.preventDefault();
    closeShift(parseFloat(endCashInput) || 0);
    setEndCashInput('');
  };

  const handleAddMovement = (e: React.FormEvent) => {
    e.preventDefault();
    addCashMovement(movementType, parseFloat(movementAmount) || 0, movementReason);
    setShowMovementModal(false);
    setMovementAmount('');
    setMovementReason('');
  };

  if (!activeShift) {
    return (
      <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="bg-white dark:bg-dark-surface p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-dark-border max-w-md w-full text-center">
          <div className="w-20 h-20 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
            <Lock size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t.no_active_shift[language]}</h2>
          <p className="text-gray-500 mb-8">Please start a new shift to begin processing sales.</p>
          
          <form onSubmit={handleOpenShift}>
            <div className="mb-6 text-left">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.start_cash[language]}</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input 
                  type="number" 
                  value={startCashInput}
                  onChange={(e) => setStartCashInput(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <button type="submit" className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-colors">
              {t.shift_open[language]}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const cashMovementsIn = activeShift.cashMovements.filter(m => m.type === 'in').reduce((acc, m) => acc + m.amount, 0);
  const cashMovementsOut = activeShift.cashMovements.filter(m => m.type === 'out').reduce((acc, m) => acc + m.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
             <Clock className="text-primary-600" />
             {t.active_shift[language]}
           </h1>
           <p className="text-gray-500 text-sm mt-1">Started: {new Date(activeShift.startTime).toLocaleString()}</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => { setMovementType('in'); setShowMovementModal(true); }}
             className="px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 font-medium flex items-center gap-2"
           >
             <ArrowUpCircle size={18} /> {t.cash_in[language]}
           </button>
           <button 
             onClick={() => { setMovementType('out'); setShowMovementModal(true); }}
             className="px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium flex items-center gap-2"
           >
             <ArrowDownCircle size={18} /> {t.cash_out[language]}
           </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-dark-surface p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
           <p className="text-gray-500 text-xs uppercase font-semibold">{t.start_cash[language]}</p>
           <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">${activeShift.startCash.toFixed(2)}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
           <p className="text-gray-500 text-xs uppercase font-semibold">Cash Sales</p>
           <p className="text-2xl font-bold text-green-600 mt-2">+${activeShift.cashSales.toFixed(2)}</p>
        </div>
        <div className="bg-white dark:bg-dark-surface p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
           <p className="text-gray-500 text-xs uppercase font-semibold">Net Cash Movement</p>
           <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
             ${(cashMovementsIn - cashMovementsOut).toFixed(2)}
           </p>
        </div>
        <div className="bg-primary-600 p-5 rounded-2xl shadow-lg shadow-primary-500/20 text-white">
           <p className="text-white/80 text-xs uppercase font-semibold">{t.expected_cash[language]}</p>
           <p className="text-3xl font-bold mt-2">${activeShift.expectedCash.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Close Shift Form */}
         <div className="lg:col-span-1 bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t.shift_close[language]}</h3>
           <form onSubmit={handleCloseShift} className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.actual_cash[language]}</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <input 
                    type="number" 
                    value={endCashInput}
                    onChange={(e) => setEndCashInput(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
                    placeholder="0.00"
                    required
                  />
                </div>
             </div>
             {endCashInput && (
               <div className={`p-4 rounded-xl border ${parseFloat(endCashInput) - activeShift.expectedCash === 0 ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'}`}>
                 <div className="flex justify-between items-center">
                   <span className="text-sm font-medium">{t.variance[language]}</span>
                   <span className="text-lg font-bold">
                     {parseFloat(endCashInput) - activeShift.expectedCash > 0 ? '+' : ''}
                     ${(parseFloat(endCashInput) - activeShift.expectedCash).toFixed(2)}
                   </span>
                 </div>
               </div>
             )}
             <button type="submit" className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-colors">
               {t.shift_close[language]}
             </button>
           </form>
         </div>

         {/* History Table */}
         <div className="lg:col-span-2 bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <History size={20} />
              Shift History
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 uppercase font-semibold">
                  <tr>
                    <th className="px-4 py-3">Ended</th>
                    <th className="px-4 py-3">Start Cash</th>
                    <th className="px-4 py-3">Sales</th>
                    <th className="px-4 py-3">Expected</th>
                    <th className="px-4 py-3">Actual</th>
                    <th className="px-4 py-3">Variance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {shiftHistory.map(shift => {
                     const variance = (shift.endCash || 0) - shift.expectedCash;
                     return (
                      <tr key={shift.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="px-4 py-3 text-gray-900 dark:text-white">
                          {shift.endTime ? new Date(shift.endTime).toLocaleString() : '-'}
                        </td>
                        <td className="px-4 py-3">${shift.startCash.toFixed(2)}</td>
                        <td className="px-4 py-3 text-green-600">+${shift.cashSales.toFixed(2)}</td>
                        <td className="px-4 py-3 font-medium">${shift.expectedCash.toFixed(2)}</td>
                        <td className="px-4 py-3 font-medium">${shift.endCash?.toFixed(2)}</td>
                        <td className={`px-4 py-3 font-bold ${variance === 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {variance > 0 ? '+' : ''}{variance.toFixed(2)}
                        </td>
                      </tr>
                     );
                  })}
                  {shiftHistory.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-gray-400">No previous shifts found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
         </div>
      </div>

      {/* Cash Movement Modal */}
      {showMovementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-dark-surface w-full max-w-sm rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-4 dark:text-white">
              {movementType === 'in' ? t.cash_in[language] : t.cash_out[language]}
            </h3>
            <form onSubmit={handleAddMovement} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">{t.amount[language]}</label>
                <input 
                  type="number" 
                  value={movementAmount}
                  onChange={e => setMovementAmount(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">{t.reason[language]}</label>
                <input 
                  type="text" 
                  value={movementReason}
                  onChange={e => setMovementReason(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border dark:text-white"
                  required
                />
              </div>
              <div className="flex gap-2 mt-6">
                <button type="button" onClick={() => setShowMovementModal(false)} className="flex-1 py-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                  Cancel
                </button>
                <button type="submit" className={`flex-1 py-2 text-white rounded-lg font-medium ${movementType === 'in' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};