import React, { useContext, useMemo } from 'react';
import { GlobalContext } from '../context/globalState';

export const Summary = () => {
  const { transactions } = useContext(GlobalContext);

  const { total, income, expense } = useMemo(() => {
    let total = 0;
    let income = 0;
    let expense = 0;

    for (let i = 0; i < transactions.length; i++) {
      const amount = transactions[i].amount;

      total += amount;

      if (amount > 0) {
        income += amount;
      } else {
        expense += amount;
      }
    }

    return {
      total: total.toFixed(2),
      income: income.toFixed(2),
      expense: Math.abs(expense).toFixed(2)
    };
  }, [transactions]);

  return (
     <div className="bg-gradient-to-br from-[#76b852] to-[#8dc26f] p-8 text-white rounded-3xl shadow-lg text-center mb-10">
      <h4 className="text-sm font-medium uppercase tracking-wider opacity-90">Your Balance</h4>
      <h1 className="text-5xl font-bold my-4">${total}</h1>
      
      <div className="flex gap-4 mt-6">
        <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
          <p className="text-xs font-bold uppercase text-green-100 mb-1">Income</p>
          <p className="text-2xl font-semibold">${income}</p>
        </div>
        <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
          <p className="text-xs font-bold uppercase text-red-100 mb-1">Expenses</p>
          <p className="text-2xl font-semibold">${expense}</p>
        </div>
      </div>
    </div>
  );
};